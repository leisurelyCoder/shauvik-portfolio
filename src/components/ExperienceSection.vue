<template>
  <section id="experience" class="border-b border-slate-800 bg-slate-950">
    <div class="mx-auto max-w-5xl px-6 py-16 lg:py-20">
      <Motion
        tag="div"
        class="mb-8 space-y-3"
        :initial="{ opacity: 0, y: 24 }"
        :in-view="{ opacity: 1, y: 0 }"
        :in-view-options="{ once: true, amount: 0.3 }"
        :transition="{ duration: 0.5 }"
      >
        <h2 class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Experience</h2>
        <h3 class="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
          Roles where impact is measurable.
        </h3>
        <p class="max-w-xl text-xs text-slate-400">
          Ownership across architecture, delivery, and leadership—shipping platforms that handle real traffic, revenue,
          and operational complexity.
        </p>
      </Motion>

      <div class="relative">
        <div class="absolute left-3 top-0 h-full w-px bg-gradient-to-b from-brand-500 via-slate-700 to-slate-800"></div>
        <div class="space-y-8">
          <Motion
            v-for="(item, index) in experience"
            :key="item.company + item.role"
            tag="div"
            class="relative flex gap-6 pl-8"
            :initial="{ opacity: 0, y: 24 }"
            :in-view="{ opacity: 1, y: 0 }"
            :in-view-options="{ once: true, amount: 0.3 }"
            :transition="{ duration: 0.4, delay: index * 0.05 }"
          >
            <div class="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center">
              <div class="h-2.5 w-2.5 rounded-full bg-slate-900 ring-2 ring-brand-500"></div>
            </div>
            <div class="space-y-2 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p class="text-xs font-semibold text-slate-100">
                    {{ item.role }}
                  </p>
                  <p class="text-xs text-slate-400">
                    {{ item.company }}
                  </p>
                </div>
                <p class="text-[11px] text-slate-400">
                  {{ item.period }}
                </p>
              </div>
              <ul class="mt-2 space-y-1.5 text-xs text-slate-300">
                <li v-for="bullet in item.bullets" :key="bullet" class="flex gap-2">
                  <span class="mt-[6px] h-1 w-2 rounded-full bg-emerald-400"></span>
                  <span>{{ bullet }}</span>
                </li>
              </ul>
            </div>
          </Motion>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { EXPERIENCE as experience } from "../constants/profile";
</script>

