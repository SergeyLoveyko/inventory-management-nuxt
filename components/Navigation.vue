<script setup lang="ts">
const route = useRoute();

interface NavLinks {
  name: string;
  path: string;
}

const navLinks: NavLinks[] = [
  // { name: 'Приход', path: '/orders'},
  { name: 'menu_orders', path: '/orders'},
  { name: 'menu_groups', path: '/groups'},
  { name: 'menu_products', path: '/products'},
  { name: 'menu_users', path: '/users'},
  { name: 'menu_settings', path: '/settings'},
]

const isActive = (path: string) => {
  return route.path.includes(path);
}
</script>

<template>
  <div class="user position-relative mx-auto mt-4 mb-5">
    <img 
      src="/user.jpg"
      class="user__img rounded-circle border border-2 shadow-sm w-100 h-100"
      alt="User"
      >

      <button
        class="user__settings position-absolute bottom-0 end-0 bg-white rounded-circle border-0"
      >
        <img src="/settings.png" class="d-flex aling-item-center justify-content-center" alt="Settings">
      </button>
  </div>

  <ul class="nav flex-column w-100 text-center fw-bold">
    <li v-for="link in navLinks" :key="link.path" class="nav__item mb-4">
      <NuxtLink
        :to="link.path"
        class="nav__link text-dark text-uppercase"
        :class="{ 'nav__link_active': isActive(link.path) }"
        active-class="nav__link_active"
      >
        {{ $t(link.name) }}
      </NuxtLink>

    </li>
  </ul>

</template>

<style scoped>
  .user {
    width: 90px;
    height: 90px;
  }

  .user__img {
    object-fit: cover;
  }

  .user__settings {
    width: 40px;
    height: 40px;
    transform: translate(15%, 5%);
    cursor: pointer;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.15);
    transition: all 0.3s ease;
    overflow: hidden;
 }

  .user__settings:hover {
    box-shadow: 0 0 15px rgba(0, 0, 0, 0.2);
  }

  .user__settings img {
    height: 25px;
    width: 25px;
    margin-left: 1px;
    transition: transform 0.6s ease;
    filter: opacity(0.4) grayscale(100%);
    padding: 0;
  }

  .user__settings:hover img {
    transform: rotate(90deg);
    color: #6c757d;
    filter: opacity(0.5);
  }

  .nav__link {
    font-size: 0.8rem;
    cursor: pointer;
    transition: all 0.3s ease;
    border-bottom: 3px solid transparent;
    text-decoration: none;
  }

  .nav__link:hover {
    border-bottom-color: #b2b8b5 !important;
  }

  .nav__link_active {
    border-bottom-color: #198754 !important;
  }
</style>