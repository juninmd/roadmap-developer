<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from "vue";
import { useData } from "vitepress";
import {
  calculateProgress,
  clearCompletedTopics,
  createStorageKey,
  isTrailPath,
  loadCompletedTopics,
  normalizeTopics,
  saveCompletedTopics,
  toggleTopic,
  type ProgressStorage,
  type TrailTopic,
} from "../../utils/trail-progress";

const props = defineProps<{ collapsible?: boolean }>();

const { page } = useData();
const expanded = ref(!props.collapsible);
const topics = ref<TrailTopic[]>([]);
const completed = ref<string[]>([]);
const ready = ref(false);

const isTrailPage = computed(() => isTrailPath(page.value.relativePath));
const storageKey = computed(() => createStorageKey(page.value.relativePath));
const visible = computed(
  () => ready.value && isTrailPage.value && topics.value.length > 0,
);
const percent = computed(() =>
  calculateProgress(topics.value.length, completed.value.length),
);
const isComplete = computed(
  () => topics.value.length > 0 && completed.value.length === topics.value.length,
);

function getStorage(): ProgressStorage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

function refresh() {
  if (!isTrailPage.value) {
    topics.value = [];
    completed.value = [];
    ready.value = false;
    return;
  }
  const doc = document.querySelector(".vp-doc");
  if (!doc) {
    topics.value = [];
    completed.value = [];
    return;
  }
  const next = normalizeTopics(
    Array.from(doc.querySelectorAll("h2[id]")).map((heading) => ({
      id: heading.id,
      title: heading.textContent,
    })),
  );
  topics.value = next;
  completed.value = loadCompletedTopics(
    getStorage(),
    storageKey.value,
    next.map((topic) => topic.id),
  );
  ready.value = true;
}

function toggle(id: string) {
  completed.value = toggleTopic(completed.value, id);
  saveCompletedTopics(getStorage(), storageKey.value, completed.value);
}

function reset() {
  completed.value = [];
  clearCompletedTopics(getStorage(), storageKey.value);
}

onMounted(() => {
  refresh();
  watch(
    () => page.value.relativePath,
    async () => {
      await nextTick();
      expanded.value = !props.collapsible;
      refresh();
    },
  );
});
</script>

<template>
  <aside v-if="visible" class="trail-progress" aria-label="Progresso da trilha">
    <div class="tp-head">
      <span class="tp-title">📈 Progresso da trilha</span>
      <span class="tp-pct" :class="{ complete: isComplete }">{{ percent }}%</span>
    </div>
    <div
      class="tp-bar"
      role="progressbar"
      aria-label="Progresso da trilha"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuenow="percent"
    >
      <span :style="{ width: `${percent}%` }" />
    </div>
    <p class="tp-count">
      {{ completed.length }} de {{ topics.length }} tópicos concluídos
    </p>
    <button
      v-if="collapsible"
      type="button"
      class="tp-toggle"
      :aria-expanded="expanded"
      aria-controls="trail-progress-topics"
      @click="expanded = !expanded"
    >
      {{ expanded ? "Esconder tópicos" : "Marcar tópicos concluídos" }}
    </button>
    <ul
      v-show="expanded"
      id="trail-progress-topics"
      class="tp-topics"
      :class="{ roomy: collapsible }"
    >
      <li v-for="topic in topics" :key="topic.id">
        <label>
          <input
            type="checkbox"
            :checked="completed.includes(topic.id)"
            @change="toggle(topic.id)"
          />
          <span :class="{ done: completed.includes(topic.id) }">
            {{ topic.title }}
          </span>
        </label>
      </li>
    </ul>
    <p v-if="isComplete" class="tp-done" role="status">
      🎉 Trilha concluída! Bora para a próxima.
    </p>
    <button
      v-if="expanded && completed.length"
      type="button"
      class="tp-reset"
      @click="reset"
    >
      Limpar progresso
    </button>
  </aside>
</template>

<style scoped>
.trail-progress {
  margin-top: 16px;
  padding: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  font-size: 13px;
}
.tp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.tp-title {
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.tp-pct {
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-brand-1);
}
.tp-pct.complete {
  color: #15803d;
}
.dark .tp-pct.complete {
  color: #4ade80;
}
.tp-bar {
  height: 8px;
  margin: 8px 0 6px;
  border-radius: 999px;
  background: var(--vp-c-default-soft);
  overflow: hidden;
}
.tp-bar span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--vp-c-brand-1), #22d3ee);
  transition: width 0.2s ease;
}
.tp-count {
  margin: 0 0 8px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.tp-topics {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 4px;
  max-height: 220px;
  overflow-y: auto;
}
.tp-topics.roomy {
  max-height: none;
  margin-top: 8px;
}
.tp-topics.roomy label {
  padding: 8px 0;
  font-size: 15px;
}
.tp-topics.roomy input {
  width: 18px;
  height: 18px;
}
.tp-toggle {
  min-height: 32px;
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.tp-topics li {
  margin: 0;
}
.tp-topics label {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  cursor: pointer;
  line-height: 1.35;
  color: var(--vp-c-text-1);
}
.tp-topics input {
  margin: 2px 0 0;
  accent-color: var(--vp-c-brand-1);
  flex: none;
}
.tp-topics span.done {
  color: var(--vp-c-text-3);
  text-decoration: line-through;
}
.tp-done {
  margin: 8px 0 0;
  font-size: 12px;
  font-weight: 600;
  color: #15803d;
}
.dark .tp-done {
  color: #4ade80;
}
.tp-reset {
  margin-top: 8px;
  padding: 4px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 12px;
  cursor: pointer;
}
.tp-reset:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
</style>
