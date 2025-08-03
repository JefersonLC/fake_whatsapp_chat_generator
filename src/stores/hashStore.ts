import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useHashStore = defineStore('hash', () => {
  const currentPath = ref(window.location.hash)

  window.addEventListener('hashchange', () => {
    currentPath.value = window.location.hash
  })

  function currentPanel(to: string): boolean {
    return (currentPath.value || '#panel1') === to
  }

  return { currentPath, currentPanel }
})
