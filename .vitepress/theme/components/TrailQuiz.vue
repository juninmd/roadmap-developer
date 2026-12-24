<script setup lang="ts">
import { computed, reactive } from "vue";
import { withBase } from "vitepress";
import {
  QUIZ_QUESTIONS,
  isQuizComplete,
  recommendTrails,
  type Answer,
} from "../../../utils/trail-recommender";

const answers = reactive<Answer[]>(QUIZ_QUESTIONS.map(() => null));

const answeredCount = computed(
  () => QUIZ_QUESTIONS.filter((_, index) => answers[index] !== null).length,
);
const complete = computed(() => isQuizComplete(answers));
const matches = computed(() =>
  complete.value ? recommendTrails(answers) : [],
);
const top = computed(() => matches.value[0] ?? null);
const runnerUp = computed(() => matches.value[1] ?? null);

function reset() {
  answers.forEach((_, index) => {
    answers[index] = null;
  });
}
</script>

<template>
  <section class="trail-quiz" aria-label="Teste de trilha recomendada">
    <p class="trail-quiz__progress">
      {{ answeredCount }} de {{ QUIZ_QUESTIONS.length }} perguntas respondidas
    </p>

    <form @submit.prevent>
      <fieldset
        v-for="(question, qi) in QUIZ_QUESTIONS"
        :key="question.id"
        class="trail-quiz__question"
      >
        <legend>{{ qi + 1 }}. {{ question.title }}</legend>
        <div class="trail-quiz__options">
          <label
            v-for="(option, oi) in question.options"
            :key="oi"
            class="trail-quiz__option"
            :class="{ 'is-selected': answers[qi] === oi }"
          >
            <input
              v-model="answers[qi]"
              type="radio"
              :name="`trail-quiz-${question.id}`"
              :value="oi"
            />
            <span>{{ option.label }}</span>
          </label>
        </div>
      </fieldset>
    </form>

    <div class="trail-quiz__result" aria-live="polite">
      <template v-if="complete && top">
        <p class="trail-quiz__eyebrow">Sua trilha recomendada</p>
        <h3>{{ top.trail.emoji }} {{ top.trail.name }}</h3>
        <p>{{ top.trail.description }}</p>
        <p class="trail-quiz__match">
          Compatibilidade: <strong>{{ top.compatibility }}%</strong>
        </p>
        <a class="trail-quiz__cta" :href="withBase(top.trail.path)">
          Explorar trilha {{ top.trail.name }} →
        </a>
        <p v-if="runnerUp" class="trail-quiz__runner-up">
          Também combina com você:
          <a :href="withBase(runnerUp.trail.path)">
            {{ runnerUp.trail.emoji }} {{ runnerUp.trail.name }}
          </a>
        </p>
        <button type="button" class="trail-quiz__reset" @click="reset">
          Refazer teste
        </button>
      </template>
      <p v-else class="trail-quiz__hint">
        Responda todas as perguntas para ver sua trilha recomendada.
      </p>
    </div>
  </section>
</template>

<style scoped>
.trail-quiz {
  margin: 24px 0 32px;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg-soft);
}

.trail-quiz__progress {
  margin: 0 0 16px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.trail-quiz__question {
  margin: 0 0 18px;
  padding: 0;
  border: 0;
}

.trail-quiz__question legend {
  margin-bottom: 8px;
  padding: 0;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.trail-quiz__options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 8px;
}

.trail-quiz__option {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
  cursor: pointer;
  transition:
    border-color 0.15s,
    background 0.15s;
}

.trail-quiz__option:hover {
  border-color: var(--vp-c-brand-1);
}

.trail-quiz__option.is-selected {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.trail-quiz__option:focus-within {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.trail-quiz__option input {
  margin-top: 3px;
  accent-color: var(--vp-c-brand-1);
}

.trail-quiz__result {
  margin-top: 20px;
  padding: 16px;
  border-radius: 12px;
  border: 1px dashed var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.trail-quiz__eyebrow {
  margin: 0 0 4px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--vp-c-brand-1);
}

.trail-quiz__result h3 {
  margin: 0 0 8px;
  font-size: 22px;
}

.trail-quiz__result p {
  margin: 0 0 8px;
}

.trail-quiz__match {
  color: var(--vp-c-text-2);
}

.trail-quiz__cta {
  display: inline-block;
  margin: 4px 0 8px;
  padding: 8px 14px;
  border-radius: 8px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-weight: 600;
  text-decoration: none;
}

.trail-quiz__cta:hover {
  background: var(--vp-c-brand-2);
  color: var(--vp-c-white);
}

.trail-quiz__runner-up {
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.trail-quiz__runner-up a {
  font-weight: 600;
}

.trail-quiz__reset {
  margin-top: 4px;
  padding: 6px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  cursor: pointer;
}

.trail-quiz__reset:hover {
  border-color: var(--vp-c-brand-1);
}

.trail-quiz__hint {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
</style>
