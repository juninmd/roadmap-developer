<script setup lang="ts">
import { computed } from "vue";
import DefaultTheme from "vitepress/theme";
import { useData } from "vitepress";
import { isTrailPath } from "../../utils/trail-progress";
import TrailProgress from "./TrailProgress.vue";

const { Layout } = DefaultTheme;
const { page } = useData();
const showTrailProgress = computed(() =>
  isTrailPath(page.value.relativePath),
);
</script>

<template>
  <Layout>
    <template v-if="showTrailProgress" #aside-outline-after>
      <TrailProgress />
    </template>
  </Layout>
</template>
