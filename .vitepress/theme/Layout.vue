<script setup lang="ts">
import DefaultTheme from "vitepress/theme";
import TrailProgress from "./TrailProgress.vue";

const { Layout } = DefaultTheme;
</script>

<template>
  <Layout>
    <template #aside-outline-after>
      <TrailProgress />
    </template>
  </Layout>
</template>
