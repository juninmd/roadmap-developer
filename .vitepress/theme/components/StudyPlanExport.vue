<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { withBase } from "vitepress";
import {
  buildStudyPlanMarkdown,
  collectStudyProgress,
  createStudyPlanFilename,
  summarizeStudyProgress,
  type KeyedProgressStorage,
  type StudyProgressEntry,
} from "../../../utils/study-plan";

const entries = ref<StudyProgressEntry[]>([]);
const totalTopics = computed(
  () => summarizeStudyProgress(entries.value).totalTopics,
);

function getStorage(): KeyedProgressStorage | null {
  try {
    return typeof window === "undefined"
      ? null
      : (window.localStorage as KeyedProgressStorage);
  } catch {
    return null;
  }
}

function refresh() {
  entries.value = collectStudyProgress(getStorage());
}

function download() {
  if (entries.value.length === 0) return;
  const markdown = buildStudyPlanMarkdown(entries.value);
  const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = createStudyPlanFilename();
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

onMounted(refresh);
</script>

<template>
  <section class="study-plan" aria-label="Meu plano de estudos">
    <div class="study-plan__head">
      <p class="study-plan__eyebrow">📤 Exportável</p>
      <span class="study-plan__badge">{{ totalTopics }} tópicos</span>
    </div>

    <p v-if="entries.length === 0" class="study-plan__empty">
      Marque tópicos nas trilhas para montar seu plano. O progresso fica salvo
      no seu navegador e pode ser exportado quando você quiser.
    </p>

    <template v-else>
      <p class="study-plan__summary">
        Você já concluiu <strong>{{ totalTopics }}</strong> tópicos em
        <strong>{{ entries.length }}</strong> trilhas. Baixe um checklist em
        Markdown para acompanhar offline.
      </p>
      <ul class="study-plan__list">
        <li v-for="entry in entries" :key="entry.path">
          <a :href="withBase(entry.href)">
            {{ entry.emoji }} {{ entry.name }}
          </a>
          <span>{{ entry.topics.length }} concluído(s)</span>
        </li>
      </ul>
      <button type="button" class="study-plan__download" @click="download">
        Baixar plano em Markdown
      </button>
    </template>
  </section>
</template>

<style scoped>
.study-plan {
  margin: 24px 0 32px;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg-soft);
}

.study-plan__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
}

.study-plan__eyebrow {
  margin: 0;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--vp-c-brand-1);
}

.study-plan__badge {
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.study-plan__empty,
.study-plan__summary {
  margin: 0 0 12px;
  color: var(--vp-c-text-2);
  font-size: 14px;
}

.study-plan__list {
  display: grid;
  gap: 8px;
  margin: 0 0 16px;
  padding: 0;
  list-style: none;
}

.study-plan__list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
  margin: 0;
}

.study-plan__list a {
  font-weight: 600;
  text-decoration: none;
}

.study-plan__list a:hover {
  text-decoration: underline;
}

.study-plan__list span {
  color: var(--vp-c-text-2);
  font-size: 12px;
  white-space: nowrap;
}

.study-plan__download {
  padding: 8px 16px;
  border: 0;
  border-radius: 8px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.study-plan__download:hover {
  background: var(--vp-c-brand-2);
}

.study-plan__download:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
</style>
