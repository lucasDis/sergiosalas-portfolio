<template>
  <section id="sobre-mi" class="pt-20 lg:pt-24">
    <div class="container">
      <SectionLabel>{{ $t("about.title") }}</SectionLabel>
      <div
        class="grid grid-cols-1 gap-7 sm:grid-cols-[1.4fr_1fr] sm:items-start"
      >
        <p
          class="font-serif text-[clamp(1.3rem,3vw,1.8rem)] font-light leading-[1.55] text-content"
        >
          {{ $t("about.bio") }}
          <em class="italic text-muted">{{ $t("about.bio_em") }}</em>
        </p>
        <div class="flex flex-col gap-3.5">
          <CredCard
            v-for="cred in $t('about.creds', { returnObjects: true })"
            :key="cred.institution"
            :institution="cred.institution"
          >
            {{ cred.text }}
          </CredCard>
        </div>
      </div>
    </div>
  </section>
</template>

<script src="./About.js"></script>
