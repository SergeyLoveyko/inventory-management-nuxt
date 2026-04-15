# Inventory Management System (Nuxt 3)

Профессиональное SPA-приложение для управления товарными запасами и приходами. Выполнено в рамках тестового задания.

## 🚀 Технологический стек
- **Framework:** Nuxt 3 (SSR Mode)
- **State Management:** Pinia (Modular stores)
- **Language:** TypeScript (Strict typing)
- **Styling:** Bootstrap 5 + SCSS (BEM architecture)
- **Internationalization:** @nuxtjs/i18n (RU/EN support)
- **API:** REST API (Axios) + Mokky.dev
- **Animations:** Vue TransitionGroup (smooth list filtering)
- **Real-time:** Socket.io client logic for session counting

## 🛠 Функциональные возможности
- **Orders Management:** Просмотр списка заказов с динамическим расчетом сумм в двух валютах (USD/UAH) и Master-Detail интерфейсом.
- **Products Inventory:** Глобальный список товаров с многоуровневой фильтрацией (тип, спецификация) и плавными анимациями.
- **Multi-language:** Полная поддержка русского и английского языков.
- **Real-time UI:** Живые часы и счетчик активных сессий.
- **Security:** Модальные окна подтверждения для критических действий.

- **Backup & Recovery System:** Реализована система автоматического архивирования заказов при удалении.
- **Data Integrity:** При восстановлении данных из архива автоматически пересчитываются связи (Foreign Keys) между заказами и продуктами, что гарантирует сохранность данных даже при смене ID сервером.
- **Web Storage:** Состояние выбранного языка и предпочтения интерфейса (стиль модальных окон) сохраняются в LocalStorage.

## 📦 Установка и запуск
1. Установите зависимости: `npm install`
2. Запустите в режиме разработки: `npm run dev`
3. Сборка для продакшена: `npm run build`

## 🐳 Docker (Обязательное требование)
Сборка образа:
```bash
docker build -t inventory-app .