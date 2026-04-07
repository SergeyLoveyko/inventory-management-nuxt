<template>
  <div class="layout-wrapper px-0 shadow-lg min-vh-100 d-flex flex-column bg-white">
    <header class="header">
      <TopMenu />
    </header>
    
    <div class="main-container">
      <nav class="sidebar">
        <!-- <Navigation /> -->
        <ul class="list-unstyled text-center">
          <li class="mb-2 text-uppercase">Приход</li>
          <li class="mb-2 text-uppercase">Группы</li>
          <li class="mb-2 text-uppercase">Продукты</li>
          <li class="mb-2 text-uppercase">Пользователи</li>
          <li class="text-uppercase">Настройки</li>
        </ul>
      </nav>

      <main class="content">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped>
  .layout-wrapper {
    max-width: 1800px;
    margin: 0 auto;
    width: 100%;
    display: flex;
    flex-direction: column;
    height: 100vh;
  }

  .header {
    display: flex;
    align-items: center;
    background-color: #fff;
    padding: 10px 0px;
    box-shadow: 0 8px 12px #f0f3f5;
    z-index: 10;
  }

  .main-container {
    display: flex;
    flex-grow: 1;
    overflow: hidden;
  }

  .sidebar {
    width: 170px;
    background-color: #fff;
    color: #000;
    padding: 20px;
    box-shadow: 16px 0px 14px 3px #f0f3f5;
    z-index: 5;
  }

  .content {
    flex-grow: 1;
    background-color: #fff;
    padding: 20px;
    overflow-y: auto;
  }

  ul li {
    font-size: 0.8rem;;
  }
</style>