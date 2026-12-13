<script setup lang="ts">
import { ref, reactive, watch, nextTick, onBeforeUnmount } from 'vue';
import { web3formsAccessKey, hcaptchaSiteKey } from './contact-config';

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ close: [] }>();

type Status = 'idle' | 'sending' | 'sent' | 'error';

const form = reactive({ name: '', email: '', message: '', botcheck: false });
const status = ref<Status>('idle');
const errorText = ref('');
const captchaToken = ref('');

const closeButton = ref<HTMLButtonElement>();
const nameInput = ref<HTMLInputElement>();
const captchaBox = ref<HTMLElement>();
let captchaId: string | undefined;

const configured = web3formsAccessKey !== '';

// hCaptcha's script is loaded only once someone opens the form.
let captchaScript: Promise<void> | undefined;
function loadCaptcha(): Promise<void> {
  if (window.hcaptcha) return Promise.resolve();
  captchaScript ??= new Promise((resolve, reject) => {
    window.__onHCaptchaLoad = () => resolve();
    const s = document.createElement('script');
    s.src = 'https://js.hcaptcha.com/1/api.js?render=explicit&onload=__onHCaptchaLoad&recaptchacompat=off';
    s.async = true;
    s.onerror = () => {
      captchaScript = undefined;
      s.remove();
      reject(new Error('captcha failed to load'));
    };
    document.head.appendChild(s);
  });
  return captchaScript;
}

async function mountCaptcha() {
  try {
    await loadCaptcha();
  } catch {
    return; // the submit handler says so if the token is missing
  }
  if (!props.open || !captchaBox.value || !window.hcaptcha || captchaId !== undefined) return;
  captchaId = window.hcaptcha.render(captchaBox.value, {
    sitekey: hcaptchaSiteKey,
    theme: 'dark',
    callback: (token) => (captchaToken.value = token),
    'expired-callback': () => (captchaToken.value = ''),
    'error-callback': () => (captchaToken.value = ''),
  });
}

function unmountCaptcha() {
  if (captchaId !== undefined) window.hcaptcha?.remove(captchaId);
  captchaId = undefined;
  captchaToken.value = '';
}

async function submit() {
  if (status.value === 'sending') return;
  if (!captchaToken.value) {
    status.value = 'error';
    errorText.value = 'Please tick the "I am human" box first.';
    return;
  }
  status.value = 'sending';
  errorText.value = '';
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: web3formsAccessKey,
        subject: `seedoubleyou.dev: message from ${form.name}`,
        from_name: 'seedoubleyou.dev',
        name: form.name,
        email: form.email,
        message: form.message,
        botcheck: form.botcheck,
        'h-captcha-response': captchaToken.value,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === false) throw new Error(data.message || `HTTP ${res.status}`);
    status.value = 'sent';
    form.name = form.email = form.message = '';
    unmountCaptcha();
  } catch {
    status.value = 'error';
    errorText.value = 'Sorry, that did not go through. Please try again in a moment.';
    if (captchaId !== undefined) window.hcaptcha?.reset(captchaId);
    captchaToken.value = '';
  }
}

async function sendAnother() {
  status.value = 'idle';
  await nextTick();
  nameInput.value?.focus();
  mountCaptcha();
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close');
}

watch(
  () => props.open,
  async (open) => {
    if (open) {
      window.addEventListener('keydown', onKey);
      if (status.value !== 'sending') status.value = 'idle';
      errorText.value = '';
      await nextTick();
      (nameInput.value ?? closeButton.value)?.focus();
      if (configured) mountCaptcha();
    } else {
      window.removeEventListener('keydown', onKey);
      unmountCaptcha();
    }
  },
);
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey);
  unmountCaptcha();
});
</script>

<template>
  <Transition name="fade">
    <div v-if="open" class="backdrop" @click.self="emit('close')">
      <div class="panel" role="dialog" aria-modal="true" aria-labelledby="contact-title">
        <header>
          <h2 id="contact-title">Contact</h2>
          <button ref="closeButton" class="close" aria-label="Close" @click="emit('close')">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
          </button>
        </header>

        <div v-if="status === 'sent'" class="done" role="status">
          <p class="lead">Thanks, your message is on its way.</p>
          <p>I'll get back to you at the address you gave.</p>
          <button class="send" type="button" @click="sendAnother">Send another</button>
        </div>

        <p v-else-if="!configured" class="lead">The contact form is not set up yet. You can reach me on LinkedIn in the meantime.</p>

        <form v-else @submit.prevent="submit">
          <p class="lead">Questions, ideas or a project to talk about? Leave a message and I'll reply by email.</p>

          <label>
            <span>Name</span>
            <input ref="nameInput" v-model.trim="form.name" name="name" autocomplete="name" required maxlength="100" />
          </label>
          <label>
            <span>Email</span>
            <input v-model.trim="form.email" name="email" type="email" autocomplete="email" required maxlength="200" />
          </label>
          <label>
            <span>Message</span>
            <textarea v-model.trim="form.message" name="message" rows="6" required maxlength="5000"></textarea>
          </label>

          <!-- Honeypot: hidden from people, bots tend to tick it. -->
          <input v-model="form.botcheck" class="botcheck" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" />

          <div ref="captchaBox" class="captcha"></div>

          <p v-if="status === 'error'" class="error" role="alert">{{ errorText }}</p>

          <button class="send" type="submit" :disabled="status === 'sending'">
            {{ status === 'sending' ? 'Sending…' : 'Send message' }}
          </button>
        </form>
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
  width: min(520px, 100%);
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
  margin-bottom: 14px;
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

.lead {
  margin: 0 0 18px;
  font-size: 15px;
  line-height: 1.55;
}

.done p:not(.lead) {
  margin: -8px 0 20px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.65);
}

form {
  display: flex;
  flex-direction: column;
}

label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 14px;
}

label span {
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
}

input,
textarea {
  box-sizing: border-box;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
  font: inherit;
  font-size: 16px; /* 16px keeps iOS from zooming in on focus */
  color: #fff;
  transition: border-color 0.2s ease, background 0.2s ease;
}

textarea {
  resize: vertical;
  min-height: 110px;
  line-height: 1.5;
}

input:focus,
textarea:focus {
  border-color: rgba(255, 255, 255, 0.5);
  background: rgba(255, 255, 255, 0.07);
  outline: none;
}

.botcheck {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.captcha {
  min-height: 78px;
  margin: 2px 0 14px;
}

.error {
  margin: 0 0 14px;
  font-size: 14px;
  color: #ff9b8f;
}

.send {
  align-self: flex-start;
  padding: 8px 16px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 999px;
  background: transparent;
  font: inherit;
  font-size: 14px;
  color: #fff;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.send:hover:not(:disabled),
.send:focus-visible {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.5);
  outline: none;
}

.send:disabled {
  opacity: 0.6;
  cursor: progress;
}

@media (max-width: 560px) {
  .panel {
    padding: 18px 16px 20px;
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
