<script lang="ts" setup>
import { ref } from "vue";
import type { AccordionItem } from "@nuxt/ui";
import { addDays, startOfToday } from "date-fns";

useSeoMeta({
  title: "Clubkalender en activiteiten",
  description: "Wanneer is er kijkles, een clubuitstap of turnfeest? Bekijk de datums en praktische afspraken voor de activiteiten van de Hamse Turnvereniging.",
});

const items = ref<AccordionItem[]>([]);

const { data: calendar } = await useAsyncData("calendar", () =>
  queryCollection("kalender")
    .where("date", ">=", addDays(startOfToday(), -1).toISOString())
    .order("date", "ASC")
    .all()
);

if (calendar.value) {
  for (const event of calendar.value) {
    items.value.push({
      label: event.title,
      content: event.description,
      body: event.body,
    });
  }
}
</script>

<!-- eslint-disable vue/no-multiple-template-root -->
<template>
  <section id="banner">
    <div class="max-w-6xl mx-auto flex flex-col px-8 py-[120px]">
      <h1>Kalender</h1>
    </div>
  </section>
  <section class="max-w-6xl mx-auto flex flex-col gap-8 px-8 py-16 w-full">
    <motion-reveal class="flex flex-col gap-4">
      <h2>Seizoen 2026-2027</h2>
      <p>
        Hier kan je al onze activiteiten van dit turnseizoen terugvinden.<br />We vullen deze
        kalender regelmatig aan, dus kom hier zeker nog eens terug!
      </p>
    </motion-reveal>
    <motion-reveal :delay="0.1">
      <u-accordion
        :items
        :ui="{
          trailingIcon: 'size-8! text-neutral-400 group-data-[state=open]:text-primary-500',
        }"
        :unmount-on-hide="false"
      >
        <template #default="{ item }">
          <div class="flex flex-col gap-1">
            <h3>{{ item.label }}</h3>
            <p class="text-neutral-400">{{ item.content }}</p>
          </div>
        </template>
        <template #content="{ item }">
          <content-renderer class="detail pb-3.5" :value="item.body" :prose="false" />
        </template>
      </u-accordion>
    </motion-reveal>
  </section>
</template>

<style scoped>
@reference "./../assets/css/main.css";

section#banner {
  @apply bg-primary-300;
  background-image: url("/images/banner.jpg");
}
</style>

<style>
@reference "./../assets/css/main.css";

.detail {
  > p,
  > ul {
    @apply pb-2;
  }

  > a {
    @apply mb-2;
  }

  strong {
    @apply font-semibold;
  }
}
</style>
