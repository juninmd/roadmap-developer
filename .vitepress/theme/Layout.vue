<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import DefaultTheme from "vitepress/theme";
import { useData } from "vitepress";
import { isTrailPath } from "../../utils/trail-progress";
import TrailProgress from "./TrailProgress.vue";

const { Layout } = DefaultTheme;
const { page } = useData();
const showTrailProgress = computed(() =>
  isTrailPath(page.value.relativePath),
);

// VitePress hides the whole aside below 1280px, so the checklist moves above the text there.
const isNarrow = ref(false);
let query: MediaQueryList | undefined;
const updateLayout = () => {
  isNarrow.value = query?.matches ?? false;
};
onMounted(() => {
  query = window.matchMedia("(max-width: 1279.98px)");
  updateLayout();
  query.addEventListener("change", updateLayout);
});
onBeforeUnmount(() => query?.removeEventListener("change", updateLayout));
</script>

<template>
  <Layout>
    <template v-if="showTrailProgress" #doc-before>
      <div class="trail-progress-top">
        <TrailProgress v-if="isNarrow" collapsible />
      </div>
    </template>
    <template v-if="showTrailProgress && !isNarrow" #aside-outline-after>
      <TrailProgress />
    </template>
  </Layout>
</template>

<style scoped>
/* Keeps the room of the collapsed checklist, so the text does not jump when it loads. */
.trail-progress-top {
  min-height: 142px;
  margin-bottom: 24px;
}
@media (min-width: 1280px) {
  .trail-progress-top {
    display: none;
  }
}
</style>
