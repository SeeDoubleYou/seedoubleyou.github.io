<script setup lang="ts">
// A little drawn figure for the About window: in a suit for work, with a guitar for life.
defineProps<{ mode: 'work' | 'life' }>();
</script>

<template>
  <svg class="avatar" :class="mode" viewBox="0 0 120 130" aria-hidden="true">
    <circle cx="60" cy="68" r="58" class="halo" />

    <!-- work: suit, shirt and tie -->
    <g class="work-body">
      <path d="M22 130c0-28 14-44 38-44s38 16 38 44z" fill="#2a3242" />
      <path d="M50 88l10 18 10-18z" fill="#f3f4f6" />
      <path d="M57.5 92h5l-1.2 4 3 22-4.3 5-4.3-5 3-22z" fill="#d6455d" />
      <path d="M50 88l10 18-8 6-6-20zM70 88l-10 18 8 6 6-20z" fill="#1f2633" />
    </g>

    <!-- life: t-shirt and a guitar with lights -->
    <g class="life-body">
      <path d="M22 130c0-28 14-44 38-44s38 16 38 44z" fill="#3c7f6c" />
      <path d="M50 88c3 6 17 6 20 0" fill="none" stroke="#2f6656" stroke-width="3" />
      <g transform="rotate(-38 60 112)">
        <rect x="58" y="62" width="6" height="40" rx="1.5" fill="#7a4a24" />
        <rect x="56.5" y="56" width="9" height="9" rx="2" fill="#5b3519" />
        <ellipse cx="61" cy="104" rx="13" ry="10" fill="#c98a4b" />
        <ellipse cx="61" cy="119" rx="16" ry="12" fill="#c98a4b" />
        <circle cx="61" cy="108" r="4.2" fill="#3a2414" />
        <path d="M59.5 62v52M61 62v52M62.5 62v52" stroke="#f5e6c8" stroke-width="0.4" opacity="0.8" />
        <circle class="led l1" cx="51" cy="118" r="1.8" />
        <circle class="led l2" cx="71" cy="118" r="1.8" />
        <circle class="led l3" cx="61" cy="127" r="1.8" />
      </g>
      <circle cx="44" cy="104" r="5" fill="#f1c7a3" />
      <circle cx="74" cy="120" r="5" fill="#f1c7a3" />
    </g>

    <!-- head -->
    <rect x="54" y="74" width="12" height="14" rx="4" fill="#e3b48f" />
    <circle cx="60" cy="56" r="22" fill="#f1c7a3" />
    <path class="hair-work" d="M38 54c0-16 10-24 22-24s22 8 22 22c-4-8-12-11-22-11s-17 4-22 13z" fill="#5a3b26" />
    <path class="hair-life" d="M37 56c-2-18 9-28 23-28 15 0 25 9 23 26-3-6-6-9-9-10 1 3 0 5-2 6-1-4-4-6-7-7 0 3-2 5-5 5 0-3-2-5-4-5-2 3-6 5-11 5-3 2-6 5-8 8z" fill="#5a3b26" />
    <circle cx="52" cy="58" r="2" fill="#2b2b2b" />
    <circle cx="68" cy="58" r="2" fill="#2b2b2b" />
    <path class="mouth-work" d="M54 67q6 3 12 0" fill="none" stroke="#8a4a3a" stroke-width="2" stroke-linecap="round" />
    <path class="mouth-life" d="M52 65q8 9 16 0z" fill="#8a4a3a" />
  </svg>
</template>

<style scoped>
.avatar {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.halo {
  fill: rgba(255, 255, 255, 0.05);
  stroke: rgba(255, 255, 255, 0.12);
}

.work-body,
.life-body,
.hair-work,
.hair-life,
.mouth-work,
.mouth-life {
  transition: opacity 0.35s ease, transform 0.45s cubic-bezier(0.3, 1.5, 0.5, 1);
  transform-box: view-box;
  transform-origin: 60px 130px;
}

.work .life-body,
.work .hair-life,
.work .mouth-life,
.life .work-body,
.life .hair-work,
.life .mouth-work {
  opacity: 0;
}

.work .life-body {
  transform: translateY(14px) scale(0.92);
}

.life .work-body {
  transform: translateY(14px) scale(0.92);
}

.life .life-body {
  animation: strum 2.4s ease-in-out infinite;
}

@keyframes strum {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-2deg); }
}

.led {
  animation: glow 1.8s ease-in-out infinite;
}

.l1 { fill: #ff5d8f; }
.l2 { fill: #5dd6ff; animation-delay: 0.6s; }
.l3 { fill: #b6ff5d; animation-delay: 1.2s; }

@keyframes glow {
  0%, 100% { opacity: 0.35; }
  50% { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .life .life-body,
  .led {
    animation: none;
  }
}
</style>
