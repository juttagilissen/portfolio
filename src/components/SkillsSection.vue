<script setup lang="ts">
import { Code2, Layers, Palette, Database } from "lucide-vue-next";

import SkillCard from "./SkillCard.vue";
import { skillCategories } from "../data/skills";

const categoryIcons = {
  Code2,
  Layers,
  Palette,
  Database,
};

function getCategoryIcon(name: string) {
  return categoryIcons[name as keyof typeof categoryIcons] ?? Code2;
}
</script>

<template>
  <section id="skills" class="section skills">
    <div class="container">
      <div class="section-header" data-reveal>
        <p class="section-label">02 / Skills</p>

        <h2>My technical toolkit.</h2>

        <p class="section-description">
          The technologies, tools and methods I use to turn ideas into digital
          experiences.
        </p>
      </div>

      <div class="categories">
        <div
          v-for="category in skillCategories"
          :key="category.title"
          class="category"
        >
          <div class="category-header">
            <div class="category-icon">
              <component :is="getCategoryIcon(category.icon)" :size="18" />
            </div>

            <h3>{{ category.title }}</h3>
          </div>

          <div class="skills-grid" data-stagger>
            <SkillCard
              v-for="skill in category.skills"
              :key="skill.name"
              :skill="skill"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills {
  border-top: 1px solid var(--color-border);
}

.categories {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: 28px 32px;
}

.category {
  min-width: 0;
}

.category-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.category-icon {
  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;
  flex-shrink: 0;

  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);

  color: var(--color-accent);
}

.category-header h3 {
  font-size: 17px;
  font-weight: 600;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}

@media (max-width: 1000px) {
  .categories {
    gap: 24px;
  }

  .skills-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .categories {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .skills-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 480px) {
  .skills-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .category-header h3 {
    font-size: 16px;
  }
}
</style>
