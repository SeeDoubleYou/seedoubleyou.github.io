<script setup lang="ts">
import { ref, watch, nextTick, onBeforeUnmount } from 'vue';
import projects from './projects';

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
      <div class="panel" role="dialog" aria-modal="true" aria-labelledby="projects-title">
        <header>
          <h2 id="projects-title">Projects</h2>
          <button ref="closeButton" class="close" aria-label="Close" @click="emit('close')">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
          </button>
        </header>
        <ul class="list">
          <li v-for="p in projects" :key="p.name" class="project">
            <a :href="p.link" class="visual" tabindex="-1" aria-hidden="true">
              <img :src="p.image" :alt="p.imageAlt" :style="{ objectPosition: p.imagePosition ?? 'center' }" loading="lazy" />
            </a>
            <div class="text">
              <h3>{{ p.name }}</h3>
              <p class="tagline">{{ p.tagline }}</p>
              <p class="intro">{{ p.intro }}</p>
              <p class="role"><span>My role</span> {{ p.role }}</p>
              <a :href="p.link" class="go">{{ p.linkLabel }} <span aria-hidden="true">→</span></a>
            </div>
          </li>
        </ul>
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

.list {
  display: grid;
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.project {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 20px;
  padding: 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
}

.visual {
  display: block;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 8px;
  background: #000;
}

.visual img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.project:hover .visual img {
  transform: scale(1.03);
}

.text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

h3 {
  margin: 2px 0 0;
  font-size: 22px;
  font-weight: 600;
  color: #fff;
}

.tagline {
  margin: 2px 0 10px;
  font-size: 13px;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.5);
}

.intro {
  margin: 0 0 14px;
  font-size: 15px;
  line-height: 1.55;
}

.role {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.75);
}

.role span {
  margin-right: 6px;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
}

.go {
  align-self: flex-start;
  margin-top: auto;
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

  .project {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .visual {
    aspect-ratio: 16 / 9;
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
