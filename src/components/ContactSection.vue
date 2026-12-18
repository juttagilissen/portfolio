
<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'

import {
  Mail,
  Github,
  Linkedin,
  FileDown,
  ArrowUpRight,
  Copy,
  Check
} from 'lucide-vue-next'

import { contact } from '../data/contact'

const copied = ref(false)
const copyError = ref(false)

let copyTimeout: ReturnType<typeof setTimeout> | undefined

async function copyEmail() {
  if (!contact.email) return

  if (copyTimeout) clearTimeout(copyTimeout)

  copied.value = false
  copyError.value = false

  try {
    await navigator.clipboard.writeText(contact.email)

    copied.value = true

    copyTimeout = setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copyError.value = true
  }
}

onBeforeUnmount(() => {
  if (copyTimeout) clearTimeout(copyTimeout)
})
</script>

<template>
  <section id="contact" class="section contact">
    <div class="contact-glow" aria-hidden="true"></div>

    <div class="container contact-content" data-reveal>
      <p class="section-label">05 / Contact</p>

      <h2>
        Let's build something
        <span>together.</span>
      </h2>

      <p class="contact-description">
        I'm looking for new opportunities starting in
        {{ contact.availability }}. Whether you have a
        project in mind or just want to connect,
        I'd love to hear from you.
      </p>

      <div class="availability">
        <span class="status-dot"></span>
        Available from {{ contact.availability }}
      </div>

      <div v-if="contact.email" class="email-contact">
        <div class="email-card">
          <div class="email-icon">
            <Mail :size="22" />
          </div>

          <div class="email-details">
            <span class="email-label">
              Email address
            </span>

            <span class="email-address">
              {{ contact.email }}
            </span>
          </div>

          <button
            type="button"
            class="copy-button"
            :class="{ copied }"
            :aria-label="copied ? 'Email copied' : 'Copy email address'"
            :title="copied ? 'Copied!' : 'Copy email address'"
            @click="copyEmail"
          >
            <Check v-if="copied" :size="19" />
            <Copy v-else :size="19" />
          </button>

          <Transition name="tooltip">
            <span
              v-if="copied"
              class="copy-tooltip"
              role="status"
            >
              Copied!
            </span>
          </Transition>
        </div>

        <p v-if="copyError" class="copy-error" role="status">
          Couldn't copy automatically. Please select and copy
          the email address manually.
        </p>

        <a
          :href="`mailto:${contact.email}`"
          class="contact-button"
        >
          <Mail :size="19" />
          Send an email
          <ArrowUpRight :size="17" />
        </a>
      </div>

      <div class="social-links">
        <a
          v-if="contact.github"
          :href="contact.github"
          target="_blank"
          rel="noopener noreferrer"
          class="social-link"
        >
          <Github :size="19" />
          GitHub
        </a>

        <a
          v-if="contact.linkedin"
          :href="contact.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="social-link"
        >
          <Linkedin :size="19" />
          LinkedIn
        </a>

        <a
          v-if="contact.cv"
          :href="contact.cv"
          download
          class="social-link"
        >
          <FileDown :size="19" />
          Download CV
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  position: relative;
  overflow: hidden;
  border-top: 1px solid var(--color-border);
}

.contact-glow {
  position: absolute;
  top: 50%;
  left: 50%;

  width: 800px;
  height: 500px;

  background: radial-gradient(
    ellipse,
    #6495ed12 0%,
    transparent 70%
  );

  transform: translate(-50%, -50%);
  pointer-events: none;
}

.contact-content {
  position: relative;

  display: flex;
  flex-direction: column;
  align-items: center;

  text-align: center;
}

.contact-content h2 {
  max-width: 800px;
  margin-top: 16px;

  font-size: clamp(36px, 5vw, 64px);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.contact-content h2 span {
  color: var(--color-accent);
}

.contact-description {
  max-width: 580px;
  margin-top: 24px;

  color: var(--color-text-secondary);
  font-size: 16px;
  line-height: 1.8;
}

/* Availability */

.availability {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  margin-top: 28px;

  color: var(--color-accent);
  font-size: 13px;
  font-weight: 500;
}

.status-dot {
  position: relative;

  width: 8px;
  height: 8px;
  flex-shrink: 0;

  background: var(--color-accent);
  border-radius: 50%;
}

.status-dot::after {
  content: '';
  position: absolute;
  inset: -4px;

  border: 1px solid var(--color-accent);
  border-radius: 50%;

  animation: pulse 2.5s ease-out infinite;
}

@keyframes pulse {
  0% {
    transform: scale(0.8);
    opacity: 0.8;
  }

  100% {
    transform: scale(1.8);
    opacity: 0;
  }
}

/* Email contact */

.email-contact {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;

  width: 100%;
  max-width: 440px;
  margin-top: 32px;
}

.email-card {
  position: relative;

  display: flex;
  align-items: center;
  gap: 14px;

  width: 100%;
  padding: 14px;

  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);

  text-align: left;

  transition:
    border-color var(--transition-normal),
    box-shadow var(--transition-normal);
}

.email-card:hover {
  border-color: var(--color-accent);
  box-shadow: 0 6px 24px #6495ed12;
}

.email-icon {
  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;
  flex-shrink: 0;

  background: #6495ed15;
  border-radius: var(--radius-sm);

  color: var(--color-accent);
}

.email-details {
  display: flex;
  flex-direction: column;
  gap: 3px;

  flex: 1;
  min-width: 0;
}

.email-label {
  color: var(--color-text-secondary);
  font-size: 11px;
  font-weight: 500;
}

.email-address {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 500;

  overflow-wrap: anywhere;
  user-select: all;
}

/* Copy button */

.copy-button {
  display: grid;
  place-items: center;

  width: 38px;
  height: 38px;
  flex-shrink: 0;

  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);

  color: var(--color-text-secondary);
  cursor: pointer;

  transition:
    color var(--transition-normal),
    border-color var(--transition-normal),
    background var(--transition-normal),
    transform var(--transition-normal);
}

.copy-button:hover {
  color: var(--color-accent);
  border-color: var(--color-accent);
  background: #6495ed15;
}

.copy-button:active {
  transform: scale(0.92);
}

.copy-button.copied {
  color: #22c55e;
  border-color: #22c55e;
  background: #22c55e12;
}

.copy-tooltip {
  position: absolute;
  top: -34px;
  right: 8px;

  padding: 5px 10px;

  background: var(--color-surface);
  border: 1px solid #22c55e;
  border-radius: var(--radius-sm);

  color: var(--color-text);
  font-size: 11px;
  font-weight: 600;

  pointer-events: none;
}

.copy-error {
  color: var(--color-text-secondary);
  font-size: 12px;
}

.tooltip-enter-active,
.tooltip-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.tooltip-enter-from,
.tooltip-leave-to {
  opacity: 0;
  transform: translateY(5px);
}

/* Send email button */

.contact-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;

  padding: 14px 26px;

  background: var(--color-accent);
  border: 1px solid var(--color-accent);
  border-radius: var(--radius-md);

  color: var(--color-background);
  font-size: 14px;
  font-weight: 600;

  transition:
    transform var(--transition-normal),
    box-shadow var(--transition-normal);
}

.contact-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 32px #6495ed40;
}

/* Social links */

.social-links {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;

  margin-top: 24px;
}

.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 12px 20px;

  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);

  color: var(--color-text-secondary);
  font-size: 13px;
  font-weight: 500;

  transition:
    transform var(--transition-normal),
    color var(--transition-normal),
    border-color var(--transition-normal),
    background var(--transition-normal);
}

.social-link:hover {
  transform: translateY(-3px);
  color: var(--color-accent);
  border-color: var(--color-accent);
  background: var(--color-surface-hover);
}

/* Responsive layout */

@media (max-width: 480px) {
  .contact-description {
    font-size: 14px;
  }

  .email-card {
    padding: 12px;
    gap: 10px;
  }

  .email-icon {
    width: 36px;
    height: 36px;
  }

  .email-icon svg {
    width: 19px;
    height: 19px;
  }

  .email-address {
    font-size: 12px;
  }

  .copy-button {
    width: 34px;
    height: 34px;
  }

  .social-link {
    padding: 10px 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .status-dot::after {
    animation: none;
  }

  .email-card,
  .copy-button,
  .contact-button,
  .social-link,
  .tooltip-enter-active,
  .tooltip-leave-active {
    transition: none;
  }

  .contact-button:hover,
  .social-link:hover,
  .copy-button:active {
    transform: none;
  }
}
</style>
