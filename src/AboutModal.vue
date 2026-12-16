<script setup lang="ts">
import { ref, watch, nextTick, onBeforeUnmount } from 'vue';
import about from './about';

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ close: [] }>();

const closeButton = ref<HTMLButtonElement>();

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close');
}

watch(
  () => props.open,
  async (open) => {
    if (open) {
      window.addEventListener('keydown', onKey);
      await nextTick();
      closeButton.value?.focus();
    } else {
      window.removeEventListener('keydown', onKey);
    }
  },
);
onBeforeUnmount(() => window.removeEventListener('keydown', onKey));
</script>

<template>
  <Transition name="fade">
    <div v-if="open" class="backdrop" @click.self="emit('close')">
      <div class="panel" role="dialog" aria-modal="true" aria-labelledby="about-title">
        <header>
          <h2 id="about-title">About</h2>
          <button ref="closeButton" class="close" aria-label="Close" @click="emit('close')">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
          </button>
        </header>

        <section class="intro">
          <h3>{{ about.name }}</h3>
          <p class="headline">{{ about.headline }}</p>
          <p v-for="(para, i) in about.intro" :key="i">{{ para }}</p>
        </section>

        <section v-if="about.experience.length" class="block">
          <h4>Experience</h4>
          <ol class="timeline">
            <li v-for="job in about.experience" :key="job.company + job.period">
              <div class="when">{{ job.period }}</div>
              <div class="what">
                <div class="title">{{ job.role }}</div>
                <div class="where">{{ job.company }}</div>
                <p v-if="job.summary">{{ job.summary }}</p>
              </div>
            </li>
          </ol>
        </section>

        <section v-if="about.education.length" class="block">
          <h4>Education</h4>
          <ol class="timeline">
            <li v-for="s in about.education" :key="s.school + s.period">
              <div class="when">{{ s.period }}</div>
              <div class="what">
                <div class="title">{{ s.degree }}</div>
                <div class="where">{{ s.school }}</div>
              </div>
            </li>
          </ol>
        </section>

        <section v-if="about.skills.length" class="block">
          <h4>Skills</h4>
          <ul class="skills">
            <li v-for="skill in about.skills" :key="skill">{{ skill }}</li>
          </ul>
        </section>

        <a class="go" href="https://www.linkedin.com/in/cees-willem-hofstede" target="_blank" rel="noopener">
          Full profile on LinkedIn <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: max(16px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom));
  background: rgba(4, 5, 8, 0.55);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.panel {
  width: min(760px, 100%);
  max-height: 100%;
  overflow-y: auto;
  overscroll-behavior: contain;
  box-sizing: border-box;
  padding: 22px 24px 26px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
  background: rgba(14, 16, 22, 0.94);
  color: rgba(255, 255, 255, 0.88);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

h2 {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: lowercase;
  color: rgba(255, 255, 255, 0.6);
}

.close {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  margin: -6px -8px -6px 0;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
}

.close:hover,
.close:focus-visible {
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
  outline: none;
}

.intro h3 {
  margin: 0;
  font-size: 26px;
  font-weight: 600;
  color: #fff;
}

.headline {
  margin: 2px 0 14px;
  font-size: 13px;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.5);
}

.intro p:not(.headline) {
  margin: 0 0 12px;
  font-size: 15px;
  line-height: 1.6;
}

.block {
  margin-top: 22px;
}

h4 {
  margin: 0 0 12px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
}

.timeline {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.timeline li {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 16px;
  padding: 12px 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
}

.when {
  font-size: 13px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.5);
}

.title {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
}

.where {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.what p {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.8);
}

.skills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.skills li {
  padding: 5px 11px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
}

.go {
  display: inline-block;
  margin-top: 24px;
  padding: 8px 14px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 999px;
  font-size: 14px;
  color: #fff;
  text-decoration: none;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.go:hover,
.go:focus-visible {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.5);
  outline: none;
}

@media (max-width: 560px) {
  .panel {
    padding: 18px 16px 20px;
  }

  .timeline li {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
