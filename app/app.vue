<script setup lang="ts">
import { nl } from "@nuxt/ui/locale";

const shareImage = new URL("/images/welkom/welkom.jpg", useSiteConfig().url).href;
useSeoMeta({
  ogImage: shareImage,
  ogImageWidth: 1200,
  ogImageHeight: 826,
  ogImageAlt: "Turnster maakt een salto boven de plint",
  twitterCard: "summary_large_image",
  twitterImage: shareImage,
  twitterImageAlt: "Turnster maakt een salto boven de plint",
});

// Without JavaScript the reveal animations never run, so keep that content visible.
useHead({
  noscript: [
    { innerHTML: "<style>[data-reveal]{opacity:1!important;transform:none!important}</style>" },
  ],
});
</script>

<template>
  <u-app :locale="nl">
    <nuxt-layout>
      <nuxt-page />
    </nuxt-layout>
  </u-app>
</template>
