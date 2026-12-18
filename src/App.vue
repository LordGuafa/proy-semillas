
<script setup lang="ts">
import { RouterView } from 'vue-router'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Header />
    <main id="main-content" class="flex-1 pt-36 md:pt-40 lg:pt-44">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<style scoped>
</style>
