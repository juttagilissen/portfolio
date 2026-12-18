<script setup lang="ts">
import { computed, ref, watch, onMounted, onUnmounted } from "vue";

import {
  Search,
  X,
  FolderOpen,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-vue-next";

import ProjectCard from "./ProjectCard.vue";
import { projects } from "../data/projects";

const activeFilter = ref("All");
const searchQuery = ref("");
const currentPage = ref(1);
const pageSize = ref(6);

const categoryOrder = [
  "Development",
  "UX/UI",
  "Research",
  "Data visualization",
  "Interactive technology",
  "Game development",
  "Networking & systems",
] as const;

const filters = computed(() => [
  "All",
  ...categoryOrder.filter((category) =>
    projects.some((project) => project.categories.includes(category)),
  ),
]);

const filteredProjects = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory =
      activeFilter.value === "All" ||
      project.categories.some((category) => category === activeFilter.value);

    const searchableText = [
      project.title,
      project.type,
      project.period,
      project.description,
      ...project.categories,
      ...project.technologies,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableText.includes(query);

    return matchesCategory && matchesSearch;
  });
});

function updatePageSize() {
  if (window.innerWidth <= 600) {
    pageSize.value = 2;
  } else if (window.innerWidth <= 1000) {
    pageSize.value = 4;
  } else {
    pageSize.value = 6;
  }
}

onMounted(() => {
  updatePageSize();
  window.addEventListener("resize", updatePageSize);
});

onUnmounted(() => {
  window.removeEventListener("resize", updatePageSize);
});

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredProjects.value.length / pageSize.value)),
);

const paginatedProjects = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;

  return filteredProjects.value.slice(start, start + pageSize.value);
});

const firstResult = computed(() =>
  filteredProjects.value.length
    ? (currentPage.value - 1) * pageSize.value + 1
    : 0,
);

const lastResult = computed(() =>
  Math.min(currentPage.value * pageSize.value, filteredProjects.value.length),
);

watch([activeFilter, searchQuery, pageSize], () => {
  currentPage.value = 1;
});

function goToPage(page: number) {
  if (page < 1 || page > totalPages.value) return;

  currentPage.value = page;
}

function resetFilters() {
  activeFilter.value = "All";
  searchQuery.value = "";
  currentPage.value = 1;
}
</script>

<template>
  <section id="projects" class="section projects">
    <div class="container">
      <div class="section-header" data-reveal>
        <p class="section-label">04 / Projects</p>

        <h2>From ideas to experiences.</h2>

        <p class="section-description">
          Explore my projects across software development, design and research.
        </p>
      </div>

      <div class="project-toolbar">
        <div class="filters">
          <button
            v-for="filter in filters"
            :key="filter"
            type="button"
            class="filter-button"
            :class="{ active: activeFilter === filter }"
            :aria-pressed="activeFilter === filter"
            @click="activeFilter = filter"
          >
            {{ filter }}
          </button>
        </div>

        <div class="search-box">
          <Search :size="18" />

          <input
            v-model="searchQuery"
            type="search"
            placeholder="Search projects..."
            aria-label="Search projects"
          />

          <button
            v-if="searchQuery"
            type="button"
            class="clear-search"
            aria-label="Clear search"
            @click="searchQuery = ''"
          >
            <X :size="16" />
          </button>
        </div>
      </div>

      <div class="results-info" aria-live="polite">
        <template v-if="filteredProjects.length">
          Showing {{ firstResult }}–{{ lastResult }} of
          {{ filteredProjects.length }} projects
        </template>

        <template v-else> No projects found </template>
      </div>

      <div v-if="filteredProjects.length" class="projects-stage">
        <div
          :key="`${currentPage}-${activeFilter}-${searchQuery}-${pageSize}`"
          class="projects-grid"
        >
          <ProjectCard
            v-for="project in paginatedProjects"
            :key="project.id"
            :project="project"
          />
        </div>
      </div>

      <div v-else class="empty-state">
        <FolderOpen :size="48" :stroke-width="1.3" />

        <h3>No projects found</h3>

        <p>Try another search term or select a different category.</p>

        <button type="button" class="reset-button" @click="resetFilters">
          <RotateCcw :size="15" />
          Reset filters
        </button>
      </div>

      <nav
        v-if="totalPages > 1"
        class="pagination"
        aria-label="Project pagination"
      >
        <button
          type="button"
          class="pagination-button pagination-arrow"
          :disabled="currentPage === 1"
          aria-label="Previous page"
          @click="goToPage(currentPage - 1)"
        >
          <ChevronLeft :size="18" />
        </button>

        <button
          v-for="page in totalPages"
          :key="page"
          type="button"
          class="pagination-button"
          :class="{ active: currentPage === page }"
          :aria-label="`Page ${page}`"
          :aria-current="currentPage === page ? 'page' : undefined"
          @click="goToPage(page)"
        >
          {{ page }}
        </button>

        <button
          type="button"
          class="pagination-button pagination-arrow"
          :disabled="currentPage === totalPages"
          aria-label="Next page"
          @click="goToPage(currentPage + 1)"
        >
          <ChevronRight :size="18" />
        </button>
      </nav>
    </div>
  </section>
</template>

<style scoped>
.projects {
  border-top: 1px solid var(--color-border);
}

.project-toolbar {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 20px;
  margin-bottom: 24px;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-button {
  padding: 10px 18px;

  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);

  color: var(--color-text-secondary);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;

  transition:
    background var(--transition-normal),
    border-color var(--transition-normal),
    color var(--transition-normal);
}

.filter-button:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.filter-button.active {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-background);
}

.search-box {
  display: flex;
  align-items: center;
  align-self: flex-end;
  gap: 10px;

  width: 250px;
  min-height: 42px;
  padding: 10px 14px;

  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);

  color: var(--color-text-secondary);

  transition: border-color var(--transition-normal);
}

.search-box:focus-within {
  border-color: var(--color-accent);
}

.search-box svg {
  flex-shrink: 0;
}

.search-box input {
  width: 100%;
  min-width: 0;

  background: transparent;
  border: none;
  outline: none;

  color: var(--color-text);
  font: inherit;
  font-size: 13px;
}

.search-box input::placeholder {
  color: var(--color-text-secondary);
}

.search-box input::-webkit-search-cancel-button {
  display: none;
}

.clear-search {
  display: grid;
  place-items: center;

  color: var(--color-text-secondary);
  cursor: pointer;
}

.clear-search:hover {
  color: var(--color-accent);
}

.results-info {
  margin-bottom: 24px;

  color: var(--color-text-secondary);
  font-size: 12px;
}

.projects-stage {
  min-height: 984px;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-rows: minmax(480px, auto);
  gap: 24px;

  animation: projects-fade-in 0.3s ease both;
}

@keyframes projects-fade-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Pagination */

.pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;

  margin-top: 36px;
}

.pagination-button {
  display: grid;
  place-items: center;

  width: 38px;
  height: 38px;

  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);

  color: var(--color-text-secondary);
  font-size: 13px;
  font-weight: 500;

  cursor: pointer;

  transition:
    background var(--transition-normal),
    border-color var(--transition-normal),
    color var(--transition-normal),
    transform var(--transition-normal);
}

.pagination-button:hover:not(:disabled) {
  background: var(--color-surface-hover);
  border-color: var(--color-accent);
  color: var(--color-accent);
  transform: translateY(-2px);
}

.pagination-button.active,
.pagination-button.active:hover {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-background);
}

.pagination-button:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.pagination-arrow {
  background: transparent;
}

/* Empty state */

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;

  padding: 64px 24px;

  text-align: center;
  background: var(--color-surface);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-lg);
}

.empty-state svg {
  color: var(--color-accent);
}

.empty-state h3 {
  font-size: 24px;
}

.empty-state p {
  color: var(--color-text-secondary);
  font-size: 14px;
}

.reset-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  margin-top: 8px;
  padding: 10px 18px;

  background: #6495ed0d;
  border: 1px solid var(--color-accent);
  border-radius: var(--radius-sm);

  color: var(--color-accent);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;

  transition:
    background var(--transition-normal),
    box-shadow var(--transition-normal);
}

.reset-button:hover {
  background: #6495ed20;
  box-shadow: 0 0 16px #6495ed15;
}

.reset-button svg {
  transition: transform var(--transition-normal);
}

.reset-button:hover svg {
  transform: rotate(-45deg);
}

/* Responsive layout */

@media (max-width: 1000px) {
  .projects-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: minmax(480px, auto);
  }
}

@media (max-width: 600px) {
  .projects-stage {
    min-height: 856px;
  }

  .projects-grid {
    grid-template-columns: 1fr;
    grid-auto-rows: minmax(420px, auto);
    gap: 16px;
  }

  .search-box {
    width: 100%;
  }

  .filter-button {
    padding: 8px 14px;
    font-size: 12px;
  }

  .pagination {
    gap: 6px;
    margin-top: 24px;
  }

  .pagination-button {
    width: 34px;
    height: 34px;
    font-size: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .reset-button,
  .reset-button svg,
  .pagination-button {
    transition: none;
  }

  .projects-grid {
    animation: none;
  }

  .reset-button:hover svg,
  .pagination-button:hover:not(:disabled) {
    transform: none;
  }
}
</style>