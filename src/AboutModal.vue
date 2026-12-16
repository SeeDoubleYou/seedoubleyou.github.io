<script setup lang="ts">
import { ref, watch, nextTick, onBeforeUnmount } from 'vue';
import about from './about';

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ close: [] }>();

const closeButton = ref<HTMLButtonElement>();
const mode = ref<'work' | 'life'>('work');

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
          <div class="who" :class="mode">
            <div v-if="about.photos.work && about.photos.life" class="avatar-box">
              <div class="portrait">
                <img :src="about.photos.work" alt="" :class="{ shown: mode === 'work' }" />
                <img :src="about.photos.life" alt="" :class="{ shown: mode === 'life' }" />
              </div>
            </div>
            <div class="who-text">
              <h3>{{ about.name }}</h3>
              <p class="headline">{{ mode === 'work' ? about.headline : about.life.headline }}</p>
              <div class="switch" role="radiogroup" aria-label="Show">
                <span class="knob" :class="mode" aria-hidden="true"></span>
                <button type="button" role="radio" :aria-checked="mode === 'work'" @click="mode = 'work'">
                  <svg class="icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M8.5 3.5h7l-2 3.2h-3z" />
                    <path d="M10.5 6.7 8.6 17.2 12 21l3.4-3.8-1.9-10.5" />
                    <path d="M10 10.5l4.2-1.4M9.5 14l5-1.6" class="stripe" />
                  </svg>
                  work
                </button>
                <button type="button" role="radio" :aria-checked="mode === 'life'" @click="mode = 'life'">
                  <svg class="icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M14.6 9.4 19.6 4.4M18.2 2.9l2.9 2.9" />
                    <path d="M14.6 9.4c-1.4-1.4-3.6-1.1-4.5.4-.4.7-1 1-1.8 1-2.6 0-4.6 2.4-4.1 5 .3 2 2 3.6 4 4 2.6.5 5-1.5 5-4.1 0-.8.3-1.4 1-1.8 1.5-.9 1.8-3.1.4-4.5z" />
                    <circle cx="9.6" cy="14.4" r="1.6" />
                    <path d="M7.2 17.1l1.4-1.4" />
                  </svg>
                  life
                </button>
              </div>
            </div>
          </div>
        </section>

        <Transition name="swap" mode="out-in">
          <div v-if="mode === 'work'" key="work">
            <section class="text">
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

          <div v-else key="life">
            <section class="text">
              <p>{{ about.life.intro }}</p>
            </section>
            <ul class="hobbies">
              <li v-for="h in about.life.hobbies" :key="h.title">
                <img v-if="h.image" :src="h.image" :alt="h.imageAlt ?? ''" loading="lazy" />
                <div class="hobby-text">
                  <div class="title">{{ h.title }}</div>
                  <p>{{ h.text }}</p>
                </div>
              </li>
            </ul>
          </div>
        </Transition>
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
  margin: 2px 0 12px;
  font-size: 13px;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.5);
}

.text p {
  margin: 0 0 12px;
  font-size: 15px;
  line-height: 1.6;
}

.who {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 16px;
}

.avatar-box {
  flex: none;
  width: 104px;
}

.who-text {
  min-width: 0;
}

.who {
  --acc: #3b4a6b;
}

.who.life {
  --acc: #2f7a64;
}

.switch {
  position: relative;
  display: inline-flex;
  padding: 4px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
}

.switch button {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: 104px;
  height: 38px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  font: inherit;
  font-size: 14px;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  transition: color 0.3s ease;
}

.switch button:hover {
  color: rgba(255, 255, 255, 0.85);
}

.switch button[aria-checked='true'] {
  color: #fff;
}

.switch .icon {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 50% 30%;
}

.switch button[aria-checked='true'] .icon {
  animation: wiggle 0.7s ease;
}

@keyframes wiggle {
  30% { transform: rotate(-16deg) scale(1.12); }
  65% { transform: rotate(10deg); }
}

@media (prefers-reduced-motion: reduce) {
  .switch button[aria-checked='true'] .icon {
    animation: none;
  }
}

.switch button:focus-visible {
  outline: 1px solid rgba(255, 255, 255, 0.6);
}

.knob {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: 104px;
  border-radius: 999px;
  background: var(--acc);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
  transition: transform 0.4s cubic-bezier(0.3, 1.3, 0.5, 1), background 0.4s ease;
}

.knob.life {
  transform: translateX(104px);
}

.hobbies {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
}

.hobbies li {
  overflow: hidden;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
}

.hobbies img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background: #000;
}

.hobby-text {
  padding: 12px 14px;
}

.portrait {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  border: 2px solid var(--acc);
  border-radius: 50%;
  background: #000;
  transition: border-color 0.4s ease;
}

.portrait img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transform: scale(1.06);
  transition: opacity 0.4s ease, transform 0.5s ease;
}

.portrait img.shown {
  opacity: 1;
  transform: none;
}

.hobbies p {
  margin: 4px 0 0;
  font-size: 14px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.8);
}

.swap-enter-active,
.swap-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.swap-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.swap-leave-to {
  opacity: 0;
  transform: translateY(-6px);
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

@media (max-width: 720px) {
  .hobbies {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .panel {
    padding: 18px 16px 20px;
  }

  .timeline li {
    grid-template-columns: 1fr;
    gap: 4px;
  }

  .hobbies {
    grid-template-columns: 1fr;
  }

  .avatar-box {
    width: 84px;
  }

  .who {
    gap: 14px;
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
