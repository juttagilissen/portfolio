<script setup lang="ts">
const particles = Array.from({ length: 65 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 13) % 100}%`,
  top: `${(index * 23 + 9) % 100}%`,
  size: `${index % 4 + 2}px`,
  opacity: 0.35 + (index % 5) * 0.12,
  duration: `${6 + index % 8}s`,
  delay: `-${index % 9}s`
}))
</script>

<template>
  <div class="animated-background" aria-hidden="true">
    <div class="gradient gradient-one"></div>
    <div class="gradient gradient-two"></div>

    <span
      v-for="particle in particles"
      :key="particle.id"
      class="particle"
      :style="{
        left: particle.left,
        top: particle.top,
        width: particle.size,
        height: particle.size,
        opacity: particle.opacity,
        animationDuration: particle.duration,
        animationDelay: particle.delay
      }"
    ></span>
  </div>
</template>

<style scoped>
.animated-background {
  position: fixed;
  inset: 0;

  overflow: hidden;
  pointer-events: none;
  z-index: -1;
}

.gradient {
  position: absolute;
  width: 65%;
  aspect-ratio: 1;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.12;
  will-change: transform;
}

.gradient-one {
  top: -30%;
  right: -15%;
  background: var(--color-brand);
  animation: drift-one 18s ease-in-out infinite alternate;
}

.gradient-two {
  bottom: -40%;
  left: -20%;
  background: var(--color-brand-dark);
  animation: drift-two 22s ease-in-out infinite alternate;
}

.particle {
  position: absolute;
  border-radius: 50%;
  background: var(--color-accent);
  box-shadow: 0 0 8px var(--color-brand);
  animation: float ease-in-out infinite alternate;
}

@keyframes drift-one {
  from {
    transform: translate(0, 0) scale(1);
  }

  to {
    transform: translate(-15%, 20%) scale(1.2);
  }
}

@keyframes drift-two {
  from {
    transform: translate(0, 0) scale(1);
  }

  to {
    transform: translate(20%, -15%) scale(1.1);
  }
}

@keyframes float {
  from {
    transform: translate(0, 0);
  }

  to {
    transform: translate(12px, -24px);
  }
}

@media (max-width: 768px) {
  .gradient {
    width: 100%;
    filter: blur(70px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .gradient,
  .particle {
    animation: none;
  }
}
</style>