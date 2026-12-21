<script setup lang="ts">
import { ref } from 'vue'
import {
  GraduationCap,
  MapPin,
  BriefcaseBusiness,
  UserRound
} from 'lucide-vue-next'

const imageError = ref(false)

const interests = [
  'Software development',
  'UX/UI design',
  'Human-computer interaction',
  'Research'
]
</script>

<template>
  <section id="about" class="section about">
    <div class="container">
      <div class="section-header" data-reveal>
        <p class="section-label">01 / About me</p>
        <h2>Curiosity meets creativity.</h2>
      </div>

      <div class="about-grid">
        <div class="profile">
          <div class="profile-frame">
            <img
              v-if="!imageError"
              src="/images/profile.webp"
              alt="Jutta Gilissen"
              loading="lazy"
              @error="imageError = true"
            />

            <div v-else class="profile-placeholder">
              <UserRound :size="72" :stroke-width="1" />
            </div>
          </div>

          <div class="location">
            <MapPin :size="16" />
            Hasselt, Belgium
          </div>
        </div>

        <div class="about-content">
          <h3>Hi, I'm Jutta!</h3>

          <p>
            I'm a Master's student in Computer Science
            at Hasselt University, passionate about
            the intersection of technology, creativity
            and human-centered design.
          </p>

          <p>
            I enjoy turning complex problems into
            intuitive digital experiences, combining
            technical development with thoughtful design.
          </p>

          <p>
            Through my academic projects and experience
            at the Digital Future Lab, I've explored
            everything from web development and interactive
            prototypes to wearable technology and
            intelligent systems.
          </p>

          <div class="interests">
            <span
              v-for="interest in interests"
              :key="interest"
              class="interest"
            >
              {{ interest }}
            </span>
          </div>

          <div class="quick-facts">
            <div class="fact">
              <GraduationCap :size="26" />

              <div>
                <strong>Computer Science</strong>
                <span>Master's student</span>
              </div>
            </div>

            <div class="fact">
              <BriefcaseBusiness :size="26" />

              <div>
                <strong>September 2027</strong>
                <span>Available for work</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  border-top: 1px solid var(--color-border);
}

.about-grid {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  align-items: center;
  gap: 80px;
}

.profile {
  max-width: 380px;
  width: 100%;
  margin-inline: auto;
}

.profile-frame {
  position: relative;
  aspect-ratio: 4 / 5;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid color-mix(
    in srgb,
    var(--color-accent) 35%,
    transparent
  );
  box-shadow: 0 0 24px rgba(100, 149, 237, 0.08);
  overflow: hidden;
  transition:
    border-color var(--transition-normal),
    box-shadow var(--transition-normal);
}

.profile-frame:hover {
  border-color: var(--color-accent);
  box-shadow: 0 0 28px rgba(100, 149, 237, 0.15);
}

.profile-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transform: scale(1.08) translateY(-2%);
}

.profile-placeholder {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  color: var(--color-accent);
}

.location {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
  color: var(--color-text-secondary);
  font-size: 13px;
}

.location svg {
  color: var(--color-accent);
}

.about-content h3 {
  font-size: 32px;
  margin-bottom: 24px;
}

.about-content p {
  color: var(--color-text-secondary);
  margin-bottom: 18px;
  line-height: 1.8;
}

.interests {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 28px;
}

.interest {
  padding: 8px 14px;
  background: var(--color-surface);
  color: var(--color-accent);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  font-size: 12px;
  font-weight: 500;
  transition: border-color var(--transition-fast);
}

.interest:hover {
  border-color: var(--color-accent);
}

.quick-facts {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-top: 32px;
  padding-top: 28px;
  border-top: 1px solid var(--color-border);
}

.fact {
  display: flex;
  align-items: center;
  gap: 14px;
}

.fact svg {
  color: var(--color-accent);
  flex-shrink: 0;
}

.fact strong {
  display: block;
  font-size: 14px;
  font-weight: 600;
}

.fact span {
  display: block;
  color: var(--color-text-secondary);
  font-size: 12px;
}

@media (max-width: 900px) {
  .about-grid {
    gap: 40px;
  }
}

@media (max-width: 768px) {
  .about-grid {
    grid-template-columns: 1fr;
  }

  .profile {
    max-width: 280px;
  }

  .about-content h3 {
    font-size: 26px;
  }
}

@media (max-width: 480px) {
  .quick-facts {
    grid-template-columns: 1fr;
  }
}
</style>