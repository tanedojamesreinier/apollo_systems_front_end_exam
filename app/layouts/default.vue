<template>
  <v-app>
    <Header />
    <v-main class="app-main">
      <NuxtPage />
	    <ThemeToggle />
    </v-main>
    <Footer />
  </v-app>
</template>

<script>
  import Header from '~/components/header.vue'
  import Footer from '~/components/footer.vue'
  import ThemeToggle from '~/components/ThemeToggle.vue'

  export default {
    name: 'DefaultLayout',
  }
</script>

<style>
  .app-main {
    min-height: calc(100vh - 60px - 64px); 
  }
</style>
