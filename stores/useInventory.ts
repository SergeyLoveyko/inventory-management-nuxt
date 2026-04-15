import { defineStore } from 'pinia'
import axios from 'axios'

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
    isLoading: false,
    apiUrl: 'https://99ef7974c93e4d84.mokky.dev'
  }),

  getters: {
    getOrderTotal: (state) => (orderId: number) => {
      const orderProducts = state.products.filter(p => p.order === orderId)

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
      this.isLoading = true
      try {
        const [ordersRes, productsRes] = await Promise.all([
          axios.get(`${this.apiUrl}/orders`),
          axios.get(`${this.apiUrl}/products`)
        ])
        this.orders = ordersRes.data
        this.products = productsRes.data
      } catch (error) {
        console.error('Ошибка при загрузке данных:', error)
      } finally {
        this.isLoading = false
      }
    },

    async removeOrder(id: number) {
      try {
        const orderToDelete = this.orders.find(o => o.id === id);

        if (orderToDelete) {
          // const backupData = { ...orderToDelete, originalId: orderToDelete.id };
          // delete (backupData as any).id;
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
        console.log('Не удалось удалить и заархивировать заказ', error);
        alert('Ошибка при удалении');
      }
    },

    async restoreAllOrder() {
      this.isLoading = true;
      try {
        const { data: backupData } = await axios.get<OrderBackup[]>(`${this.apiUrl}/orders_backup`);
        if (!backupData?.length) return alert('Нет данных');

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
        alert('Приходы и связи продуктов успешно восстановлены!');
        return true;
      } catch (error) {
        console.log('Ошибка восстановления:', error);
        alert('Не удалось восстановить данные');
        return false;
      } finally {
        this.isLoading = false;
      }
    }
  }
})