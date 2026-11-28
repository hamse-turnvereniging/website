<script setup lang="ts">
import { setAnalyticsConsent } from "~/utils/analytics";

const enabled = location.hostname === "www.hamseturnvereniging.be";
const choice = useLocalStorage("analytics-consent", "", { writeDefaults: false });
const editing = ref(false);
const settings = useTemplateRef("settings");
const heading = useTemplateRef("heading");
const showBanner = computed(() => editing.value || !["granted", "denied"].includes(choice.value));

if (enabled) {
  watch(() => choice.value === "granted", setAnalyticsConsent, { immediate: true, flush: "sync" });
}

async function openSettings() {
  editing.value = true;
  await nextTick();
  heading.value?.focus();
}

function choose(granted = false) {
  choice.value = granted ? "granted" : "denied";
  if (editing.value) settings.value?.focus();
  editing.value = false;
}
</script>

<template>
  <div v-if="enabled">
    <button ref="settings" type="button" class="cursor-pointer hover:underline" @click="openSettings">
      Cookievoorkeuren
    </button>
    <teleport to="body">
      <section
        v-if="showBanner"
        aria-labelledby="analytics-heading"
        class="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-lg rounded-xl border border-neutral-300 bg-white p-5 text-neutral-900 shadow-lg"
      >
        <h2 id="analytics-heading" ref="heading" tabindex="-1" class="text-lg font-semibold text-neutral-900">
          Analytische cookies
        </h2>
        <p class="mt-2 text-sm">
          Mogen we met Google Analytics meten welke pagina’s worden bezocht?
          Je kunt je keuze altijd wijzigen via ‘Cookievoorkeuren’ onderaan de pagina.
        </p>
        <div class="mt-4 flex flex-wrap gap-3">
          <u-button color="neutral" variant="outline" @click="choose(false)">Weigeren</u-button>
          <u-button color="neutral" variant="outline" @click="choose(true)">Toestaan</u-button>
        </div>
      </section>
    </teleport>
  </div>
</template>
