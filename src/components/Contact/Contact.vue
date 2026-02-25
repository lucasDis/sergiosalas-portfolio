<template>
  <section id="contacto" class="pt-20 lg:pt-24">
    <div class="container">
      <SectionLabel>{{ $t("contact.title") }}</SectionLabel>
      <div
        class="border border-white/10 rounded-md py-12 px-8 text-center relative overflow-hidden bg-surface contact-block"
      >
        <h2 class="font-serif text-[clamp(2rem,6vw,3.5rem)] font-light mb-3">
          {{ $t("contact.subtitle") }}
        </h2>
        <p class="text-muted text-[0.9rem] mb-8">
          {{ $t("contact.desc") }}
        </p>
        <div
          class="flex flex-col items-center gap-3.5 sm:flex-row sm:justify-center"
        >
          <a
            class="flex items-center gap-3 text-[0.9rem] text-content border-b border-white/10 pb-1.5 transition-all duration-200 hover:text-accent hover:border-accent"
            href="tel:+543773470354"
          >
            <svg
              class="w-4 h-4 opacity-100"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.55.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.55 1 1 0 01-.25 1.01z"
              />
            </svg>
            3773 – 470354
          </a>
          <a
            class="flex items-center gap-3 text-[0.9rem] text-content border-b border-white/10 pb-1.5 transition-all duration-200 hover:text-accent hover:border-accent"
            href="mailto:sergiomimercedes@gmail.com"
          >
            <svg
              class="w-4 h-4 opacity-100"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M2 7l10 7 10-7" />
            </svg>
            sergiomimercedes@gmail.com
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script src="./Contact.js"></script>

<style scoped>
.contact-block::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    ellipse 70% 60% at 50% 100%,
    rgba(201, 64, 112, 0.1) 0%,
    transparent 70%
  );
}
</style>
