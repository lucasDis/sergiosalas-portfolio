import { ref, watchEffect } from 'vue'
import { useTranslation } from 'i18next-vue'
import BaseButton from '../atoms/BaseButton/BaseButton.vue'

export default {
  components: {
    BaseButton
  },
  setup() {
    const { i18next } = useTranslation()
    const isDark = ref(false)
    const currentLang = ref(i18next.language || 'es')

    const toggleTheme = () => {
      isDark.value = !isDark.value
      document.documentElement.classList.toggle('dark', isDark.value)
    }

    const toggleLang = () => {
      currentLang.value = currentLang.value === 'es' ? 'en' : 'es'
      i18next.changeLanguage(currentLang.value)
    }

    return {
      isDark,
      currentLang,
      toggleTheme,
      toggleLang
    }
  }
}
