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
        await axios.delete(`${this.apiUrl}/orders/${id}`)
        this.orders = this.orders.filter(o => o.id !== id)
      } catch (error) {
        console.log('Не удалось удалить заказ', error);
        alert('Не удалось удалить заказ');
      }
    }
  }
})