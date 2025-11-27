<template>
  <v-btn icon class="theme-toggle" @click="toggleTheme" :title="'Toggle theme'">
    <v-icon>
      {{ theme.global.name.value === 'light' ? 'mdi-weather-night' : 'mdi-white-balance-sunny' }}
    </v-icon>
  </v-btn>
</template>

<script lang="ts" setup>
import { useTheme } from 'vuetify'

const theme = useTheme()

function toggleTheme() {
  theme.global.name.value = theme.global.name.value === 'light' ? 'dark' : 'light'
}
</script>

<style scoped>
.theme-toggle {
  position: fixed;
  top: 80px;
  right: 20px;
  z-index: 999;
  background: var(--v-theme-surface);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}
</style>
