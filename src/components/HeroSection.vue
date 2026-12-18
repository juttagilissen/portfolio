<script setup lang="ts">
import { ArrowUpRight, ArrowDown } from 'lucide-vue-next'
</script>

<template>
  <section id="home" class="hero">
    <div class="container hero-content">
      <p class="eyebrow reveal-item">
        Hello, I'm
      </p>

      <h1 class="reveal-item">
        Jutta <span>Gilissen.</span>
      </h1>

      <p class="description reveal-item">
        Bridging technology and human-centered design.
      </p>

      <div class="availability reveal-item">
        <span class="status-dot"></span>
        Available from September 2027
      </div>

      <div class="hero-actions reveal-item">
        <a href="#projects" class="button button-primary">
          Explore my work
          <ArrowUpRight :size="18" />
        </a>

        <a href="#about" class="button button-secondary">
          About me
        </a>
      </div>
    </div>

    <a href="#about" class="scroll-indicator">
      <span>Scroll to explore</span>
      <ArrowDown :size="20" />
    </a>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: calc(100svh - var(--navbar-height));

  display: flex;
  align-items: center;
  justify-content: center;

  padding-block: 80px 120px;
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 1;
  text-align: center;
}

.eyebrow {
  color: var(--color-accent);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 3px;
  text-transform: uppercase;
}

h1 {
  font-family: var(--font-heading);
  font-size: clamp(48px, 8vw, 112px);
  font-weight: 700;
  letter-spacing: 0.01em;
  line-height: 1.1;
  margin-block: 24px;
}

h1 span {
  color: var(--color-accent);
}

.description {
  max-width: 650px;
  margin-inline: auto;

  font-size: clamp(16px, 2vw, 22px);
  color: var(--color-text-secondary);
}

.availability {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  margin-top: 24px;

  font-size: 13px;
  color: var(--color-text-secondary);
}

.status-dot {
  width: 8px;
  height: 8px;
  flex-shrink: 0;

  border-radius: 50%;
  background: var(--color-accent);

  animation: pulse 3s infinite;
}

.hero-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 16px;

  margin-top: 36px;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  min-height: 50px;
  padding: 14px 24px;

  border: 1px solid transparent;
  border-radius: var(--radius-sm);

  font-size: 14px;
  font-weight: 600;

  transition:
    transform var(--transition-normal),
    background var(--transition-normal),
    border-color var(--transition-normal),
    box-shadow var(--transition-normal);
}

.button:hover {
  transform: translateY(-3px);
}

.button-primary {
  background: var(--color-accent);
  color: var(--color-background);
}

.button-primary:hover {
  box-shadow: 0 8px 24px #6495ed30;
}

.button-secondary {
  border-color: var(--color-border);
  color: var(--color-text);
  background: transparent;
}

.button-secondary:hover {
  border-color: var(--color-accent);
  background: var(--color-surface);
}

.scroll-indicator {
  position: absolute;
  bottom: 32px;
  left: 50%;
  z-index: 1;

  transform: translateX(-50%);

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  color: var(--color-text-secondary);
}

.scroll-indicator span {
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
  white-space: nowrap;
}

.scroll-indicator svg {
  color: var(--color-accent);
  animation: bounce 2s ease-in-out infinite;
}

/* Entrance animations */

.reveal-item {
  animation: reveal 0.8s ease both;
}

.reveal-item:nth-child(1) {
  animation-delay: 0.1s;
}

.reveal-item:nth-child(2) {
  animation-delay: 0.25s;
}

.reveal-item:nth-child(3) {
  animation-delay: 0.4s;
}

.reveal-item:nth-child(4) {
  animation-delay: 0.55s;
}

.reveal-item:nth-child(5) {
  animation-delay: 0.7s;
}

@keyframes reveal {
  from {
    opacity: 0;
    transform: translateY(24px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%, 100% {
    box-shadow: 0 0 0 0 #6495ed00;
  }

  50% {
    box-shadow: 0 0 0 6px #6495ed25;
  }
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(6px);
  }
}

@media (max-width: 768px) {
  .hero {
    padding-block: 60px 110px;
  }

  .hero-actions {
    gap: 12px;
  }

  .eyebrow {
    font-size: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .reveal-item,
  .status-dot,
  .scroll-indicator svg {
    animation: none;
  }
}
</style>