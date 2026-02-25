import { computed } from 'vue'

export default {
  props: {
    href: { type: String, default: null },
    type: { type: String, default: 'button' },
    variant: { type: String, default: 'outline' }, // outline, ghost, primary
    size: { type: String, default: 'md' } // sm, md
  },
  setup(props) {
    const isInternal = computed(() => props.href && props.href.startsWith('/'))
    const componentTag = computed(() => {
      if (isInternal.value) return 'router-link'
      return props.href ? 'a' : 'button'
    })

    const routerProps = computed(() => {
      if (isInternal.value) return { to: props.href }
      return props.href ? { href: props.href } : {}
    })
    
    const variantClass = computed(() => {
      switch (props.variant) {
        case 'ghost': return 'border-transparent bg-transparent text-muted hover:text-accent hover:bg-zinc-500/5'
        case 'primary': return 'bg-accent text-white border-accent hover:bg-accent-dark'
        default: return 'text-accent border border-accent bg-transparent hover:bg-accent hover:text-white'
      }
    })
    
    const sizeClass = computed(() => {
      return props.size === 'sm' ? 'text-[0.72rem] py-1.5 px-4' : 'text-[0.8rem] py-2 px-5'
    })

    return {
      componentTag,
      variantClass,
      sizeClass,
      routerProps
    }
  }
}
