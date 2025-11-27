import { defineNuxtRouteMiddleware, navigateTo } from '#app'

export default defineNuxtRouteMiddleware((to) => {
  if (!to.matched.length) {
    return navigateTo('/')
  }
})
