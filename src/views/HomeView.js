import { ref } from 'vue'

export default {
  name: 'HomeView',
  setup() {
    const activeDef = ref('ceremonial')
    return {
      activeDef
    }
  }
}
