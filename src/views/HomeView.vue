<template>
  <div class="min-h-[90svh] pt-32 pb-12 lg:pt-40 lg:pb-20 flex items-center">
    <div
      class="container grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 lg:gap-24 items-center"
    >
      <!-- Left Column: Sergio Salas Info -->
      <section class="py-4">
        <div class="flex flex-col gap-6">
          <p
            class="text-[0.7rem] tracking-[0.25em] uppercase text-accent flex items-center gap-3 hero-eyebrow"
          >
            {{ $t("hero.eyebrow") }}
          </p>
          <h1
            class="font-serif text-[clamp(3.5rem,10vw,7rem)] font-light leading-[0.9] tracking-[-0.02em]"
          >
            <span class="block">Sergio</span>
            <span class="block italic text-muted">Salas.</span>
          </h1>
          <p
            class="font-serif text-[clamp(1rem,2vw,1.35rem)] font-light text-muted max-w-[500px] leading-relaxed"
          >
            {{ $t("hero.tagline") }}
          </p>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="pill in $t('hero.pills', { returnObjects: true })"
              :key="pill"
              class="text-[0.65rem] tracking-[0.1em] uppercase border py-1 px-3.5 rounded-full text-muted transition-all duration-300 hover:border-accent hover:text-accent"
              style="border-color: var(--border)"
              >{{ pill }}</span
            >
          </div>
        </div>
      </section>

      <!-- Right Column: Ceremonial & Protocolo Toggle -->
      <section class="py-4">
        <div
          class="bg-surface border rounded-lg overflow-hidden p-8 lg:p-10 relative shadow-2xl transition-colors duration-300 def-card"
          style="border-color: var(--border)"
        >
          <div
            class="inline-flex p-1 rounded-md border mb-8 relative z-10"
            style="border-color: var(--border); background-color: var(--bg)"
          >
            <button
              @click="activeDef = 'ceremonial'"
              class="px-5 py-1.5 text-[0.7rem] tracking-widest uppercase font-bold transition-all duration-300 rounded-[4px]"
              :class="
                activeDef === 'ceremonial'
                  ? 'bg-accent text-white shadow-lg'
                  : 'text-muted'
              "
            >
              Ceremonial
            </button>
            <button
              @click="activeDef = 'protocolo'"
              class="px-5 py-1.5 text-[0.7rem] tracking-widest uppercase font-bold transition-all duration-300 rounded-[4px]"
              :class="
                activeDef === 'protocolo'
                  ? 'bg-accent text-white shadow-lg'
                  : 'text-muted'
              "
            >
              Protocolo
            </button>
          </div>

          <div class="relative min-h-[220px]">
            <Transition name="fade" mode="out-in">
              <div :key="activeDef">
                <h3 class="font-serif text-2xl font-light mb-4 text-content">
                  {{ $t(`home.definitions.${activeDef}.title`) }}
                </h3>
                <div class="text-[0.95rem] text-muted leading-relaxed mb-6">
                  <p>{{ $t(`home.definitions.${activeDef}.desc`) }}</p>
                </div>
                <div
                  class="flex items-center gap-3 text-[0.8rem] italic border-t pt-6"
                  style="border-color: var(--border); color: var(--accent)"
                >
                  <span class="text-accent">◈</span>
                  <span>{{ $t(`home.definitions.${activeDef}.note`) }}</span>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script src="./HomeView.js"></script>
<style scoped>
/* Complex effects and transitions that are better kept in CSS */

.hero-eyebrow::before {
  content: "";
  display: block;
  width: 2rem;
  height: 1px;
  background-color: var(--accent);
}

.def-card::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.2;
  background: radial-gradient(
    circle at 50% 100%,
    var(--accent),
    transparent 70%
  );
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease-out;
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
