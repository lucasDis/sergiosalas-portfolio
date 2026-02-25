<template>
  <section id="servicios" class="pt-20 lg:pt-24">
    <div class="container">
      <SectionLabel>{{ $t("services.title") }}</SectionLabel>
      <div
        class="grid grid-cols-1 gap-[1px] border border-white/10 rounded-md overflow-hidden sm:grid-cols-2 md:grid-cols-3"
      >
        <ServiceCard
          v-for="(service, index) in $t('services.list', {
            returnObjects: true,
          })"
          :key="index"
          :num="service.num"
          :title="service.title"
          :tags="service.tags"
          :special="service.special"
          :cta="
            service.special ? { text: service.cta, link: '/contacto' } : null
          "
        >
          {{ service.desc }}
        </ServiceCard>
      </div>
    </div>
  </section>
</template>

<script src="./Services.js"></script>
