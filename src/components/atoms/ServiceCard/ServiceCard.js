import { computed } from 'vue'
import BaseButton from '../BaseButton/BaseButton.vue'

export default {
  components: {
    BaseButton
  },
  props: {
    num: String,
    title: String,
    tags: Array,
    special: Boolean,
    cta: Object
  },
  setup(props) {
    const tagRecords = computed(() => {
      return (props.tags || []).map((t, i) => ({ id: i, text: t }))
    })

    return {
      tagRecords
    }
  }
}
