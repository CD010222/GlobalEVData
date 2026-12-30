<script setup>
import { onMounted } from 'vue'
import { withBase } from 'vitepress'
import { resources } from './annualReport2026.js'

// VitePress changes the URL with pushState, which doesn't set the browser's :target.
onMounted(() => {
  const id = window.location.hash.slice(1)
  if (id && resources.some(resource => resource.id === id)) {
    document.getElementById(id)?.focus({ preventScroll: true })
  }
})
</script>

<template>
  <section class="annual-reports">
    <h1>Global Public Electric Vehicle Charging Infrastructure Annual Reports</h1>
    <details open>
      <summary>
        <h2>
          <span class="vpi-chevron-right" aria-hidden="true"></span>
          Annual Report (2026)
        </h2>
      </summary>
      <ul class="resources">
        <li v-for="resource in resources" :key="resource.label">
          <a
            :id="resource.id"
            class="resource-link"
            :href="withBase(resource.href)"
            :target="resource.newTab ? '_blank' : undefined"
            :rel="resource.newTab ? 'noopener noreferrer' : undefined"
          >
            <img v-if="resource.cover" class="cover" :src="resource.cover" alt="" />
            <span v-else class="cover website-cover">
              Webpage for Global Public Electric Vehicle Charging Infrastructure Annual Report (2026)
            </span>
            <span>[<span class="label">{{ resource.label }}</span>]</span>
          </a>
          <template v-if="resource.citation">
            <p>[Suggested citation]</p>
            <p class="description">
              <span :lang="resource.lang">
                <template v-if="resource.correspondingAuthors">
                  {{ resource.authors }}<template v-for="author in resource.correspondingAuthors" :key="author">，<span class="author">{{ author }}<sup>*</sup></span></template>.
                </template>
                {{ resource.citation }}
              </span> <em>ResearchGate.</em>
              2026. <span class="doi">DOI: {{ resource.doi }}</span>
            </p>
          </template>
          <p v-else class="description website-description">{{ resource.description }}</p>
        </li>
      </ul>
    </details>
  </section>
</template>

<style scoped>
.annual-reports {
  max-width: 1240px;
  margin: 0 auto;
  padding: 48px 24px 72px;
}

h1 {
  margin-bottom: 32px;
  font-size: clamp(23px, 2.25vw, 32px);
  line-height: 1.25;
  font-weight: 700;
  text-align: center;
  text-wrap: balance;
}

summary {
  display: block;
  cursor: pointer;
}

summary::-webkit-details-marker {
  display: none;
}

summary:is(:hover, :focus-visible) {
  color: var(--vp-c-brand-1);
}

summary:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
}

h2 {
  display: flex;
  align-items: center;
  gap: 0.35em;
  min-height: 44px;
  font-size: clamp(20px, 2vw, 26px);
  line-height: 1.3;
  font-weight: 600;
}

summary .vpi-chevron-right {
  flex-shrink: 0;
  color: var(--vp-c-brand-1);
}

details[open] .vpi-chevron-right {
  transform: rotate(90deg);
}

@media (prefers-reduced-motion: no-preference) {
  .vpi-chevron-right {
    transition: transform 0.18s ease;
  }
}

.resources {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 44px clamp(36px, 7vw, 96px);
  max-width: 756px;
  margin: 18px auto 0;
  padding: 0;
  list-style: none;
  line-height: 1.5;
}

.resource-link {
  display: block;
}

.cover {
  display: block;
  width: 100%;
  aspect-ratio: 210 / 297;
  margin-bottom: 16px;
  border: 1px solid var(--vp-c-text-1);
  background: white;
  object-fit: contain;
}

.website-cover {
  display: grid;
  align-content: center;
  padding: 5%;
  color: #3c3c43;
  text-align: center;
  font-size: 1.08rem;
  font-weight: 600;
  line-height: 1.35;
  text-wrap: balance;
}

.label {
  color: #1254c1;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.dark .label {
  color: #94bdff;
}

.resource-link:is(:target, :focus, :hover) .cover {
  outline: 2px solid var(--vp-c-brand-1);
}

.description {
  margin-top: 16px;
}

.website-description {
  margin-top: calc(16px + 1.5em);
}

.author,
.doi {
  white-space: nowrap;
}

.author sup {
  font-size: 0.75em;
  line-height: 0;
  vertical-align: super;
}

@media (max-width: 640px) {
  .annual-reports {
    padding: 32px 20px 48px;
  }

  .resources {
    grid-template-columns: 1fr;
    max-width: 340px;
  }

  .website-description {
    margin-top: 16px;
  }
}
</style>
