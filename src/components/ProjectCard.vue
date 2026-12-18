<script setup lang="ts">
import {
  Glasses,
  HeartPulse,
  Activity,
  Network,
  Monitor,
  Code2,
  CodeXml,
  Gamepad2,
  Smartphone,
  Database,
  Palette,
  Globe,
  Cpu,
  Brain,
  ArrowUpRight,
  ChartNoAxesCombined,
  LayoutDashboard,
  MessagesSquare,
  ClipboardList,
  Workflow,
  Server,
  Boxes,
  Rabbit,
  Trophy,
  Printer,
  PersonStanding,
  Mountain,
  Wallet,
  Terminal
} from 'lucide-vue-next'

import type { Project } from '../data/projects'

defineProps<{
  project: Project
}>()

const icons = {
  Glasses,
  HeartPulse,
  Activity,
  Network,
  Monitor,
  Code2,
  CodeXml,
  Gamepad2,
  Smartphone,
  Database,
  Palette,
  Globe,
  Cpu,
  Brain,
  ChartNoAxesCombined,
  LayoutDashboard,
  MessagesSquare,
  ClipboardList,
  Workflow,
  Server,
  Boxes,
  Rabbit,
  Trophy,
  Printer,
  PersonStanding,
  Mountain,
  Wallet,
  Terminal
}

function getIcon(name: string) {
  return icons[name as keyof typeof icons] ?? Code2
}
</script>

<template>
  <article class="project-card">
    <div class="card-header">
      <div class="project-icon">
        <component :is="getIcon(project.icon)" :size="28" :stroke-width="1.7" />
      </div>

      <div class="card-indicators">
        <a
          v-if="project.demoUrl || project.githubUrl"
          :href="project.demoUrl || project.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="project-link"
          :aria-label="`Open ${project.title}`"
        >
          <ArrowUpRight :size="22" class="project-arrow" aria-hidden="true" />
        </a>
      </div>
    </div>

    <div class="project-info">
      <p class="project-type">
        {{ project.type }}
      </p>

      <h3>{{ project.title }}</h3>

      <p v-if="project.period" class="project-period">
        {{ project.period }}
      </p>
    </div>

    <p class="project-description">
      {{ project.description }}
    </p>

    <div class="technologies">
      <span
        v-for="technology in project.technologies"
        :key="technology"
        class="technology"
      >
        {{ technology }}
      </span>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  position: relative;

  display: flex;
  flex-direction: column;
  gap: 20px;

  height: 100%;
  min-height: 290px;
  padding: 28px;

  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);

  transition:
    transform var(--transition-normal),
    background var(--transition-normal),
    border-color var(--transition-normal),
    box-shadow var(--transition-normal);
}

.project-card:hover {
  transform: translateY(-5px);
  background: var(--color-surface-hover);
  border-color: var(--color-accent);
  box-shadow: 0 12px 32px #6495ed15;
}

.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.project-icon {
  display: grid;
  place-items: center;

  width: 58px;
  height: 58px;

  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);

  color: var(--color-accent);

  transition:
    transform var(--transition-normal),
    border-color var(--transition-normal);
}

.project-card:hover .project-icon {
  transform: scale(1.08);
  border-color: var(--color-accent);
}

.card-indicators {
  display: flex;
  align-items: center;
  gap: 14px;
}

.project-arrow {
  color: var(--color-text-secondary);

  transition:
    transform var(--transition-normal),
    color var(--transition-normal);
}

.project-card:hover .project-arrow {
  transform: translate(3px, -3px);
  color: var(--color-accent);
}

.project-link {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
}

.project-link:hover {
  background: #6495ed15;
}

.project-type {
  color: var(--color-accent);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.8px;
  text-transform: uppercase;

  margin-bottom: 8px;
}

.project-info h3 {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 6px;
}

.project-period {
  color: var(--color-text-secondary);
  font-size: 12px;
}

.project-description {
  flex-grow: 1;

  color: var(--color-text-secondary);
  font-size: 14px;
  line-height: 1.7;
}

.technologies {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  padding-top: 16px;
  border-top: 1px solid var(--color-border);
}

.technology {
  padding: 5px 10px;

  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);

  color: var(--color-text-secondary);
  font-size: 11px;
  font-weight: 500;
  max-width: 100%;
  overflow-wrap: anywhere;
}

@media (max-width: 480px) {
  .project-card {
    padding: 22px;
    min-height: 260px;
  }

  .project-info h3 {
    font-size: 21px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-card,
  .project-icon,
  .project-arrow {
    transition: none;
  }

  .project-card:hover,
  .project-card:hover .project-icon,
  .project-card:hover .project-arrow {
    transform: none;
  }
}
</style>
