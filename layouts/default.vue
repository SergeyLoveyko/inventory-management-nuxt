<script setup>
const { locale } = useI18n()
</script>

<template>
  <div class="layout-wrapper px-0 shadow-lg min-vh-100 d-flex flex-column bg-white">
    <header class="header">
      <TopMenu />
    </header>
    
    <div class="main-container">
      <nav class="sidebar">
        <Navigation />
      </nav>

      <main class="content">
        <Transition name="page" mode="out-in">
          <div :key="locale">
            <slot />
          </div>
        </Transition>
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
    width: 200px;
    flex-shrink: 0;
    background-color: #fff;
    color: #000;
    padding: 20px;
    box-shadow: 16px 0px 14px 3px #f0f3f5;
    z-index: 5;
  }

  .content {
    flex-grow: 1;
    background-color: #fff;
    overflow-y: auto;
    position: relative;
  }

  ul li {
    font-size: 0.8rem;
  }
</style>