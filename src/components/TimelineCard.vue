<script setup lang="ts">
import { CalendarDays } from 'lucide-vue-next'
import type { TimelineItem } from '../data/experience'

defineProps<{
  item: TimelineItem
}>()
</script>

<template>
  <article class="timeline-card">
    <div
      class="timeline-dot"
      :class="{ current: item.current }"
    ></div>

    <div class="card-content">
      <div v-if="item.period" class="period">
        <CalendarDays :size="14" />
        {{ item.period }}
      </div>

      <h4>{{ item.title }}</h4>

      <p v-if="item.organization" class="organization">
        {{ item.organization }}
      </p>

      <p class="description">
        {{ item.description }}
      </p>

      <div v-if="item.tags?.length" class="tags">
        <span
          v-for="tag in item.tags"
          :key="tag"
          class="tag"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.timeline-card {
  position: relative;
  display: flex;
  padding-left: 32px;
  min-width: 0;
}

.timeline-dot {
  position: absolute;
  top: 28px;
  left: -6px;

  width: 13px;
  height: 13px;

  border: 2px solid var(--color-accent);
  border-radius: 50%;
  background: var(--color-background);
  z-index: 1;
}

.timeline-dot.current {
  background: var(--color-accent);
  box-shadow: 0 0 12px #6495ed60;
}

.card-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;

  padding: 24px;

  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);

  transition:
    transform var(--transition-normal),
    border-color var(--transition-normal),
    background var(--transition-normal),
    box-shadow var(--transition-normal);
}

.card-content:hover {
  transform: translateX(4px);
  border-color: var(--color-accent);
  background: var(--color-surface-hover);
  box-shadow: 0 8px 24px #6495ed10;
}

.period {
  display: flex;
  align-items: center;
  gap: 8px;

  margin-bottom: 12px;

  font-size: 12px;
  font-weight: 500;
  color: var(--color-accent);
}

h4 {
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 6px;
}

.organization {
  color: var(--color-accent);
  font-size: 14px;
  font-weight: 500;
}

.description {
  margin-top: 16px;
  color: var(--color-text-secondary);
  font-size: 14px;
  line-height: 1.7;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  margin-top: auto;
  padding-top: 20px;
}

.tag {
  padding: 5px 10px;

  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);

  color: var(--color-text-secondary);
  font-size: 11px;
}

@media (max-width: 480px) {
  .timeline-card {
    padding-left: 22px;
  }

  .card-content {
    padding: 18px;
  }

  h4 {
    font-size: 19px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .card-content {
    transition: none;
  }

  .card-content:hover {
    transform: none;
  }
}
</style>