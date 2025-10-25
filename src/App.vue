<template>
  
  <div class="max-w-xl w-screen mx-auto overflow-hidden relative">
    
    <router-view></router-view>

    <div class="absolute grad -z-1"></div>
  </div>

  
</template>

<script setup>
import HeaderButtons from './components/Header-buttons.vue';
</script>

