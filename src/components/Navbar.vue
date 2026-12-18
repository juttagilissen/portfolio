<script setup lang="ts">
import { ref } from 'vue'
import { Sun, Moon, Menu, X } from 'lucide-vue-next'
import { useTheme } from '../composables/useTheme'

const { theme, toggleTheme } = useTheme()
const menuOpen = ref(false)

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' }
]
</script>

<template>
  <header class="navbar">
    <div class="container navbar-content">
      <a href="#home" class="logo" aria-label="Home">
        JG<span>.</span>
      </a>

      <nav
        class="nav-links"
        :class="{ open: menuOpen }"
        aria-label="Main navigation"
      >
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          @click="menuOpen = false"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="nav-actions">
        <button
          class="icon-button"
          :aria-label="theme === 'dark'
            ? 'Switch to light mode'
            : 'Switch to dark mode'"
          @click="toggleTheme"
        >
          <Sun v-if="theme === 'dark'" :size="20" />
          <Moon v-else :size="20" />
        </button>

        <button
          class="icon-button menu-button"
          :aria-expanded="menuOpen"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="22" />
          <Menu v-else :size="22" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;

  background: color-mix(
    in srgb,
    var(--color-background) 85%,
    transparent
  );

  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--color-border);
}

.navbar-content {
  height: var(--navbar-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-family: var(--font-heading);
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -2px;
}

.logo span {
  color: var(--color-accent);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-links a {
  position: relative;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-secondary);
  transition: color var(--transition-fast);
}

.nav-links a:hover {
  color: var(--color-accent);
}

.nav-links a::after {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--color-accent);
  transition: width var(--transition-normal);
}

.nav-links a:hover::after {
  width: 100%;
}

.nav-actions {
  display: flex;
  gap: 8px;
}

.icon-button {
  display: grid;
  place-items: center;

  width: 40px;
  height: 40px;

  background: var(--color-surface);
  color: var(--color-text-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);

  transition: all var(--transition-fast);
}

.icon-button:hover {
  color: var(--color-accent);
  border-color: var(--color-accent);
}

.menu-button {
  display: none;
}

@media (max-width: 768px) {
  .menu-button {
    display: grid;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;

    padding: 24px;
    background: var(--color-background);
    border-bottom: 1px solid var(--color-border);
  }

  .nav-links.open {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 20px;
  }
}
</style>