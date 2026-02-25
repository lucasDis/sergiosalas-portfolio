<template>
  <div
    class="bg-surface p-7 transition-colors duration-300 cursor-default flex flex-col hover:bg-accent/5"
    :class="special ? 'bg-accent/10 border-l-2 border-accent' : ''"
  >
    <div
      class="font-serif text-[3rem] font-light leading-none mb-3"
      :class="special ? 'text-accent/30' : 'text-white/10'"
    >
      {{ num }}
    </div>
    <div
      class="font-serif text-[1.35rem] font-normal mb-2.5 text-content"
      :class="{ italic: special }"
    >
      {{ title }}
    </div>
    <p class="text-[0.83rem] text-muted leading-relaxed flex-1">
      <slot />
    </p>
    <div class="mt-4 flex flex-wrap gap-1.5" v-if="tags && tags.length">
      <span
        v-for="tag in tagRecords"
        :key="tag.id"
        class="text-[0.67rem] tracking-wider uppercase text-accent border border-accent/30 py-1 px-2.5 rounded-[2px]"
      >
        {{ tag.text }}
      </span>
    </div>
    <div v-if="cta" class="mt-5">
      <BaseButton :href="cta.link" size="sm">{{ cta.text }}</BaseButton>
    </div>
  </div>
</template>

<script src="./ServiceCard.js"></script>
