<script setup lang="ts">
import { BriefcaseBusiness, GraduationCap } from "lucide-vue-next";

import TimelineCard from "./TimelineCard.vue";

import { workExperience, education } from "../data/experience";
</script>

<template>
  <section id="experience" class="section experience">
    <div class="container">
      <div class="section-header" data-reveal>
        <p class="section-label">03 / Experience & Education</p>

        <h2>My journey so far.</h2>

        <p class="section-description">
          A look at my academic background, professional experience and
          continuous learning.
        </p>
      </div>

      <div class="experience-grid">
        <div class="timeline-column">
          <div class="column-header">
            <div class="column-icon">
              <BriefcaseBusiness :size="22" />
            </div>

            <h3>Work experience</h3>
          </div>

          <div class="timeline" data-stagger>
            <TimelineCard
              v-for="item in workExperience"
              :key="`${item.title}-${item.period}`"
              :item="item"
            />
          </div>
        </div>

        <div class="timeline-column">
          <div class="column-header">
            <div class="column-icon">
              <GraduationCap :size="22" />
            </div>

            <h3>Education</h3>
          </div>

          <div class="timeline" data-stagger>
            <TimelineCard
              v-for="item in education"
              :key="`${item.title}-${item.period}`"
              :item="item"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experience {
  border-top: 1px solid var(--color-border);
}

.experience-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 48px;
  row-gap: 24px;
}

.timeline-column {
  display: grid;
  grid-template-rows: subgrid;
  grid-row: span 4;
}

.column-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 4px;
}

.column-icon {
  display: grid;
  place-items: center;

  width: 42px;
  height: 42px;
  flex-shrink: 0;

  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-accent);
}

.column-header h3 {
  font-size: 20px;
  font-weight: 600;
}

.timeline {
  position: relative;

  display: grid;
  grid-template-rows: subgrid;
  grid-row: span 3;

  margin-left: 20px;
}

.timeline::before {
  content: '';
  position: absolute;

  top: 28px;
  bottom: 28px;
  left: 0;

  width: 1px;

  background: linear-gradient(
    to bottom,
    var(--color-accent),
    var(--color-border)
  );
}

@media (max-width: 900px) {
  .experience-grid {
    column-gap: 32px;
  }
}

@media (max-width: 768px) {
  .experience-grid {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .timeline-column {
    display: block;
    grid-row: auto;
  }

  .column-header {
    margin-bottom: 28px;
  }

  .timeline {
    display: flex;
    flex-direction: column;
    grid-row: auto;
    gap: 24px;
  }
}
</style>
