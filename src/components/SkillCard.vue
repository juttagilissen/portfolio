
<script setup lang="ts">
import {
  Database,
  PanelsTopLeft,
  Users,
  ClipboardCheck,
  Code2,
  Watch,
  MousePointer2,
  ChartNoAxesCombined,
  ScanEye,
  Hand,
  Workflow,
  Network,
  Share2,
  Server,
  Cpu,
  CircuitBoard,
  Wifi,
  Microchip
} from 'lucide-vue-next'

import type { Skill } from '../data/skills'

defineProps<{
  skill: Skill
}>()

const icons = {
  Database,
  PanelsTopLeft,
  Users,
  ClipboardCheck,
  Code2,
  Watch,
  MousePointer2,
  ChartNoAxesCombined,
  ScanEye,
  Hand,
  Workflow,
  Network,
  Share2,
  Server,
  Cpu,
  CircuitBoard,
  Wifi,
  Microchip
}

function getIcon(name?: string) {
  return icons[name as keyof typeof icons] ?? Code2
}
</script>

<template>
  <div class="skill-card">
    <i
      v-if="skill.icon"
      :class="`devicon-${skill.icon}-plain colored`"
      class="technology-icon"
      aria-hidden="true"
    ></i>

    <component
      v-else
      :is="getIcon(skill.lucideIcon)"
      :size="20"
      class="custom-icon"
      aria-hidden="true"
    />

    <span class="skill-name">
      {{ skill.name }}
    </span>
  </div>
</template>


<style scoped>
.skill-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;

  min-height: 72px;
  min-width: 0;
  padding: 10px 6px;

  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);

  transition:
    transform var(--transition-normal),
    border-color var(--transition-normal),
    background var(--transition-normal),
    box-shadow var(--transition-normal);
}

.skill-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-accent);
  background: var(--color-surface-hover);
  box-shadow: 0 6px 20px #6495ed15;
}

.technology-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 26px;
  height: 26px;

  font-size: 26px;
  line-height: 1;

  transition: transform var(--transition-normal);
}

.custom-icon {
  width: 24px;
  height: 24px;
  flex-shrink: 0;

  color: var(--color-accent);

  transition: transform var(--transition-normal);
}

.skill-card:hover .technology-icon,
.skill-card:hover .custom-icon {
  transform: scale(1.12);
}

.skill-name {
  max-width: 100%;

  font-size: 11px;
  font-weight: 500;
  line-height: 1.3;
  text-align: center;
  overflow-wrap: anywhere;

  color: var(--color-text-secondary);
}

.skill-card:hover .skill-name {
  color: var(--color-text);
}

.technology-icon.devicon-github-plain,
.technology-icon.devicon-unity-plain,
.technology-icon.devicon-expo-plain {
  color: var(--color-text);
}

@media (max-width: 600px) {
  .skill-card {
    min-height: 70px;
    padding: 10px 4px;
  }

  .technology-icon {
    font-size: 24px;
  }

  .skill-name {
    font-size: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .skill-card,
  .technology-icon,
  .custom-icon {
    transition: none;
  }

  .skill-card:hover,
  .skill-card:hover .technology-icon,
  .skill-card:hover .custom-icon {
    transform: none;
  }
}
</style>

