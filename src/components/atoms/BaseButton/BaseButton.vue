<template>
  <component
    :is="componentTag"
    v-bind="routerProps"
    class="inline-flex items-center justify-center font-sans font-medium tracking-[0.1em] uppercase transition-all duration-200 cursor-pointer rounded-[2px] no-underline border"
    :class="[variantClass, sizeClass]"
  >
    <slot />
  </component>
</template>

<script src="./BaseButton.js"></script>
