import { defineStore } from 'pinia'
import axios from 'axios'
import { useNuxtApp } from '#app'

interface Price {
  value: number;
  symbol: string;
  isDefault: number;
}

interface Product {
  id: number;
  serialNumber: string;
  title: string;
  type: string;
  status: string;
  order: number;
  specification: string; 
  groupTitle?: string;
  userName?: string;
  guarantee: {
    start: string;
    end: string;
  };
  price: Price[];
}

interface Order {
  id: number;
  title: string;
  dateFull: string;
  dateShort: string;
  description: string;
}

interface OrderBackup extends Order {
  originalId: number;
}

export const useInventoryStore = defineStore('inventory', {
  state: () => ({
    orders: [] as Order[],
    products: [] as Product[],
    isLoading: true,
    apiUrl: 'https://99ef7974c93e4d84.mokky.dev'
  }),

  getters: {
    getOrderTotal: (state) => (orderId: number) => {
      const orderProducts = (state.products as Product[]).filter(p => p.order === orderId)

      return orderProducts.reduce((acc, p) => {
        const usd = p.price.find(pr => pr.symbol === 'USD')?.value || 0
        const uah = p.price.find(pr => pr.symbol === 'UAH')?.value || 0
        acc.usd += usd
        acc.uah += uah
        return acc
      }, { usd: 0, uah: 0 })
    },

    getProductsCount: (state) => (orderId: number) => {
      return state.products.filter(p => p.order === orderId).length
    }
  },

  actions: {
    async fetchAllData() {
      const { $i18n } = useNuxtApp()
      const t = $i18n.t
      this.isLoading = true
      try {
        const [ordersRes, productsRes] = await Promise.all([
          axios.get(`${this.apiUrl}/orders`),
          axios.get(`${this.apiUrl}/products`)
        ])
        this.orders = ordersRes.data
        this.products = productsRes.data
      } catch (error) {
        console.error(t('log_load_error'), error);
      } finally {
        setTimeout(() => {
          this.isLoading = false
        }, 200)
      }
    },

    async removeOrder(id: number) {
      const { $i18n } = useNuxtApp()
      const t = $i18n.t
      try {
        const orderToDelete = this.orders.find(o => o.id === id);

        if (orderToDelete) {
          const { id: _, ...rest } = orderToDelete;
          const backupData: Omit<OrderBackup, 'id'> = {
            ...rest,
            originalId: id
          }
 
          await axios.post(`${this.apiUrl}/orders_backup`, backupData);
          await axios.delete(`${this.apiUrl}/orders/${id}`);

          this.orders = this.orders.filter(o => o.id !== id);
          this.products = this.products.filter(p => p.order !== id);
        }
      } catch (error) {
        console.log(t('failed_delete'), error);
        alert(t('alert_delete_error'));
      }
    },

    async restoreAllOrder() {
      const { $i18n } = useNuxtApp()
      const t = $i18n.t
      this.isLoading = true;
      try {
        const { data: backupData } = await axios.get<OrderBackup[]>(`${this.apiUrl}/orders_backup`);
        if (!backupData?.length) return alert(t('no_data'));

        backupData.sort((a, b) => a.originalId - b.originalId);

        for (const orderItem of backupData as OrderBackup[]) {
          const { id: backupId, originalId, ...orderData } = orderItem;
          const { data: newOrder } = await axios.post<Order>(`${this.apiUrl}/orders`, orderData);
          const relatedProducts = this.products.filter((p: Product) => p.order === originalId);

          for (const prod of relatedProducts) {
            await axios.patch(`${this.apiUrl}/products/${prod.id}`, { order: newOrder.id });
          }

          await axios.delete(`${this.apiUrl}/orders_backup/${backupId}`);
        }

        await this.fetchAllData();
        alert(t('alert_restore_success'));
        return true;
      } catch (error) {
        console.log(t('recovery_error'), error);
        alert(t('alert_restore_error'));
        return false;
      } finally {
        this.isLoading = false;
      }
    }
  }
})