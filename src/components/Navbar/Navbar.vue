<template>
  <nav
    class="fixed top-0 left-0 right-0 z-[100] bg-bg border-b transition-colors duration-300"
    style="border-color: var(--border)"
  >
    <div
      class="container flex items-center justify-between py-[1.4rem] sm:py-[1.6rem]"
    >
      <router-link
        to="/"
        class="font-serif text-base font-normal tracking-[0.15em] uppercase text-content hover:text-accent transition-colors duration-200"
        >Sergio Salas</router-link
      >

      <div class="flex items-center gap-6">
        <div class="nav-links hidden md:flex items-center gap-2">
          <BaseButton href="/sobre-mi" variant="ghost" size="sm">{{
            $t("nav.about")
          }}</BaseButton>
          <BaseButton href="/servicios" variant="ghost" size="sm">{{
            $t("nav.services")
          }}</BaseButton>
          <BaseButton href="/contacto" size="sm">{{
            $t("nav.contact")
          }}</BaseButton>
        </div>

        <div class="flex items-center gap-4 border-l border-zinc-500/20 pl-4">
          <!-- Language Switcher -->
          <button
            @click="toggleLang"
            class="text-[0.7rem] font-bold tracking-widest text-muted hover:text-accent transition-colors"
            :title="$t('nav.toggle_lang')"
          >
            {{ currentLang === "es" ? "EN" : "ES" }}
          </button>

          <!-- Theme Switcher -->
          <button
            @click="toggleTheme"
            class="text-[0.7rem] font-bold tracking-widest text-muted hover:text-accent transition-colors"
            :title="$t('nav.toggle_theme')"
          >
            <!-- Sun Icon -->
            <svg
              v-if="isDark"
              viewBox="0 0 24 24"
              fill="none"
              class="w-5 h-5"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="12" cy="12" r="5" />
              <path
                d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
              />
            </svg>
            <!-- Moon Icon -->
            <svg
              v-else
              viewBox="0 0 24 24"
              fill="none"
              class="w-5 h-5"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script src="./Navbar.js"></script>
