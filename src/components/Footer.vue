<script setup lang="ts">
import { ArrowUp } from 'lucide-vue-next'

const currentYear = new Date().getFullYear()

function scrollToTop() {
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  window.scrollTo({
    top: 0,
    behavior: reducedMotion ? 'instant' : 'smooth'
  })
}
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-top">
        <a href="#home" class="footer-logo">
          JG<span>.</span>
        </a>

        <button
          type="button"
          class="back-to-top"
          @click="scrollToTop"
        >
          Back to top

          <span class="arrow-container">
            <ArrowUp :size="17" />
          </span>
        </button>
      </div>

      <div class="footer-bottom">
        <p>
          © {{ currentYear }} Jutta Gilissen.
        </p>

        <p>
          Designed & developed by me.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 36px 0 24px;
  border-top: 1px solid var(--color-border);
}

.footer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;

  padding-bottom: 24px;
}

.footer-logo {
  color: var(--color-text);
  font-family: var(--font-heading);
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -1px;
}

.footer-logo span {
  color: var(--color-accent);
}

.back-to-top {
  display: inline-flex;
  align-items: center;
  gap: 12px;

  background: transparent;
  border: none;

  color: var(--color-text-secondary);
  font-size: 13px;
  cursor: pointer;
}

.arrow-container {
  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;

  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);

  color: var(--color-accent);

  transition:
    transform var(--transition-normal),
    border-color var(--transition-normal);
}

.back-to-top:hover {
  color: var(--color-accent);
}

.back-to-top:hover .arrow-container {
  transform: translateY(-3px);
  border-color: var(--color-accent);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;

  padding-top: 24px;
  border-top: 1px solid var(--color-border);

  color: var(--color-text-secondary);
  font-size: 12px;
}

@media (max-width: 480px) {
  .footer-bottom {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .arrow-container {
    transition: none;
  }

  .back-to-top:hover .arrow-container {
    transform: none;
  }
}
</style>