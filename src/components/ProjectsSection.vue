<template>
  <section id="projects" class="border-b border-slate-800 bg-slate-950">
    <div class="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <Motion
        tag="div"
        class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        :initial="{ opacity: 0, y: 24 }"
        :in-view="{ opacity: 1, y: 0 }"
        :in-view-options="{ once: true, amount: 0.3 }"
        :transition="{ duration: 0.5 }"
      >
        <div>
          <h2 class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Projects</h2>
          <h3 class="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Selected projects & repositories.
          </h3>
        </div>
        <p class="max-w-md text-xs text-slate-400">
          A snapshot of systems, tools, and products that reflect how you ship—focusing on architecture, impact, and
          real-world usage rather than toy examples.
        </p>
      </Motion>

      <div class="mt-8 grid gap-5 md:grid-cols-2">
        <Motion
          v-for="project in projects"
          :key="project.id"
          tag="div"
          class="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition-colors hover:border-slate-600 hover:bg-slate-900"
          :initial="{ opacity: 0, y: 24 }"
          :in-view="{ opacity: 1, y: 0 }"
          :in-view-options="{ once: true, amount: 0.2 }"
          :transition="{ duration: 0.4 }"
        >
          <div
            class="pointer-events-none absolute inset-px rounded-2xl bg-gradient-to-br from-brand-500/10 via-slate-900 to-emerald-500/10 opacity-0 transition-opacity group-hover:opacity-100"
          ></div>
          <div class="relative z-10 flex flex-1 flex-col gap-3">
            <div class="flex items-center justify-between gap-3">
              <h4 class="text-sm font-semibold text-slate-50">
                {{ project.name }}
              </h4>
              <span
                class="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/80 px-2.5 py-0.5 text-[11px] text-slate-300"
              >
                {{ project.badge || "GitHub" }}
              </span>
            </div>
            <p class="text-xs leading-relaxed text-slate-300">
              {{ project.description }}
            </p>
            <p class="text-xs text-emerald-300/90">
              {{ project.impact }}
            </p>
            <div class="mt-2 flex flex-wrap gap-1.5">
              <span
                v-for="tag in project.techStack"
                :key="tag"
                class="inline-flex items-center rounded-full bg-slate-900/80 px-2.5 py-0.5 text-[11px] text-slate-200"
              >
                {{ tag }}
              </span>
            </div>
            <div class="mt-3 flex items-center gap-3 text-xs">
              <a
                v-if="project.githubUrl"
                :href="project.githubUrl"
                target="_blank"
                rel="noreferrer"
                class="inline-flex items-center gap-1 text-slate-200 hover:text-brand-400"
              >
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                rel="noreferrer"
                class="inline-flex items-center gap-1 text-slate-200 hover:text-emerald-400"
              >
                <span>Live demo</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </Motion>
      </div>
    </div>
  </section>
</template>

<script setup>
import { PROJECTS as projects } from "../constants/profile";
</script>

