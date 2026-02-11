<template>
  <section id="tech" class="border-b border-slate-800 bg-slate-950">
    <div class="mx-auto max-w-5xl px-6 py-16 lg:py-20">
      <Motion
        tag="div"
        class="space-y-6"
        :initial="{ opacity: 0, y: 24 }"
        :in-view="{ opacity: 1, y: 0 }"
        :in-view-options="{ once: true, amount: 0.3 }"
        :transition="{ duration: 0.5 }"
      >
        <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Tech Stack</h2>
            <h3 class="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Modern full stack with AI integrations.
            </h3>
          </div>
          <p class="max-w-sm text-xs text-slate-400">
            Optimized for building scalable, production-grade platforms—across frontend, backend, data, and AI-powered
            workflows.
          </p>
        </div>

        <div class="mt-4 grid gap-4 md:grid-cols-2">
          <CategoryCard label="Frontend" :items="tech.frontend" />
          <CategoryCard label="Backend" :items="tech.backend" />
          <CategoryCard label="Databases" :items="tech.databases" />
          <CategoryCard label="AI & ML" :items="tech.ai" />
          <CategoryCard label="Tools & Platforms" :items="tech.tools" class="md:col-span-2" />
        </div>
      </Motion>
    </div>
  </section>
</template>

<script setup>
import { TECH_STACK as tech } from "../constants/profile";

const CategoryCard = {
  props: {
    label: String,
    items: Array
  },
  template: `
    <div class="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
      <p class="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">{{ label }}</p>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="item in items"
          :key="item"
          class="inline-flex items-center rounded-full bg-slate-900/80 px-3 py-1 text-xs text-slate-200"
        >
          <span class="mr-1 h-1.5 w-1.5 rounded-full bg-brand-500"></span>
          {{ item }}
        </span>
      </div>
    </div>
  `
};
</script>

