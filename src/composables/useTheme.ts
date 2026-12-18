import { ref, watch } from 'vue'

type Theme = 'light' | 'dark'

const savedTheme = localStorage.getItem('theme')

const theme = ref<Theme>(
  savedTheme === 'light' ? 'light' : 'dark'
)

watch(
  theme,
  (value) => {
    document.documentElement.dataset.theme = value
    localStorage.setItem('theme', value)
  },
  { immediate: true }
)

export function useTheme() {
  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  return {
    theme,
    toggleTheme
  }
}