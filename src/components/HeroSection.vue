<template>
  <section
    id="hero"
    class="relative overflow-hidden border-b border-slate-800 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900"
  >
    <div class="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-20 lg:flex-row lg:items-center lg:py-28">
      <div class="relative z-10 flex-1 space-y-6">
        <Motion
          tag="div"
          class="inline-flex items-center rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1 text-xs font-medium text-slate-300 backdrop-blur"
          :initial="{ opacity: 0, y: -8 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.4 }"
        >
          <span class="mr-1 h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
          Open to high-impact engineering roles
        </Motion>

        <Motion
          tag="div"
          class="space-y-4"
          :initial="{ opacity: 0, y: 20 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.5, delay: 0.1 }"
        >
          <h1 class="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
            {{ profile.name }}
          </h1>
          <p class="text-lg font-medium text-slate-300 sm:text-xl">
            {{ profile.title }}
          </p>
          <p class="max-w-2xl text-sm text-slate-400">
            Results-driven full stack engineer specializing in scalable architecture, real-time systems, and AI-powered
            products—bridging deep technical execution with business impact.
          </p>
          <ul class="space-y-1.5 text-sm text-slate-400">
            <li v-for="line in summary" :key="line" class="flex gap-2">
              <span class="mt-1 h-1 w-3 rounded-full bg-gradient-to-r from-brand-500 to-emerald-400"></span>
              <span>{{ line }}</span>
            </li>
          </ul>
        </Motion>

        <Motion
          tag="div"
          class="flex flex-wrap items-center gap-3 pt-2"
          :initial="{ opacity: 0, y: 10 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.4, delay: 0.2 }"
        >
          <a
            :href="profile.resumeUrl"
            download
            class="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-600 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-900/40 transition hover:from-brand-500 hover:to-emerald-400"
          >
            Download Resume
          </a>
          <a
            :href="profile.github"
            target="_blank"
            rel="noreferrer"
            class="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/60 px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:border-slate-500 hover:bg-slate-800/80"
          >
            View GitHub
          </a>
          <a
            href="#contact"
            class="inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-medium text-slate-100 underline-offset-4 hover:underline"
          >
            Contact Me
          </a>
        </Motion>
      </div>

      <Motion
        tag="div"
        class="relative flex-1"
        :initial="{ opacity: 0, x: 40 }"
        :animate="{ opacity: 1, x: 0 }"
        :transition="{ duration: 0.6, delay: 0.15 }"
      >
        <div
          class="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/70 p-6 shadow-lg shadow-black/40"
        >
          <div class="mb-4 flex items-center justify-between text-xs text-slate-400">
            <span>Bengaluru · Remote friendly</span>
            <span>Tech Lead · Full Stack</span>
          </div>
          <div class="space-y-3 text-xs text-slate-300">
            <div class="flex items-center justify-between rounded-2xl bg-slate-900/80 px-3 py-2">
              <span class="text-slate-400">Primary Focus</span>
              <span class="font-medium text-slate-100">Scalable systems & AI products</span>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div class="rounded-2xl bg-slate-900/80 px-3 py-2">
                <p class="text-[11px] text-slate-400">High-traffic scale</p>
                <p class="text-sm font-semibold text-slate-50">10M+ users</p>
              </div>
              <div class="rounded-2xl bg-slate-900/80 px-3 py-2">
                <p class="text-[11px] text-slate-400">Backend latency</p>
                <p class="text-sm font-semibold text-emerald-400">-40% response time</p>
              </div>
              <div class="rounded-2xl bg-slate-900/80 px-3 py-2">
                <p class="text-[11px] text-slate-400">Order throughput</p>
                <p class="text-sm font-semibold text-emerald-400">+50% speed</p>
              </div>
              <div class="rounded-2xl bg-slate-900/80 px-3 py-2">
                <p class="text-[11px] text-slate-400">Team leadership</p>
                <p class="text-sm font-semibold text-slate-50">8 engineers</p>
              </div>
            </div>
          </div>
        </div>
      </Motion>
    </div>
  </section>
</template>

<script setup>
import { HERO_SUMMARY as summary, PROFILE as profile } from "../constants/profile";
</script>

