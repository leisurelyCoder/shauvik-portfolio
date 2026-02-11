<template>
  <section id="achievements" class="border-b border-slate-800 bg-slate-950">
    <div class="mx-auto max-w-5xl px-6 py-16 lg:py-20">
      <Motion
        tag="div"
        class="space-y-4"
        :initial="{ opacity: 0, y: 24 }"
        :in-view="{ opacity: 1, y: 0 }"
        :in-view-options="{ once: true, amount: 0.3 }"
        :transition="{ duration: 0.5 }"
      >
        <h2 class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Highlights</h2>
        <h3 class="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
          Impact that scales with the product.
        </h3>
        <ul class="mt-4 space-y-2 text-sm text-slate-300">
          <li v-for="item in achievements" :key="item" class="flex gap-3">
            <span class="mt-2 h-1 w-3 rounded-full bg-gradient-to-r from-brand-500 to-emerald-400"></span>
            <span>{{ item }}</span>
          </li>
        </ul>
      </Motion>
    </div>
  </section>
</template>

<script setup>
import { ACHIEVEMENTS as achievements } from "../constants/profile";
</script>

