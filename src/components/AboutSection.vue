<template>
  <section id="about" class="border-b border-slate-800 bg-slate-950">
    <div class="mx-auto max-w-5xl px-6 py-16 lg:py-20">
      <Motion
        tag="div"
        class="space-y-6"
        :initial="{ opacity: 0, y: 24 }"
        :in-view="{ opacity: 1, y: 0 }"
        :in-view-options="{ once: true, amount: 0.4 }"
        :transition="{ duration: 0.5 }"
      >
        <h2 class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">About</h2>
        <h3 class="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
          Full stack engineering with architecture, AI, and delivery ownership.
        </h3>
        <div class="space-y-4 text-sm leading-relaxed text-slate-300">
          <p v-for="p in paragraphs" :key="p">
            {{ p }}
          </p>
        </div>

        <div class="mt-6 grid gap-4 text-xs text-slate-300 sm:grid-cols-3">
          <div class="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <p class="mb-1 text-[11px] uppercase tracking-[0.18em] text-slate-400">Architecture</p>
            <p class="font-medium">
              Designed multi-layer WebSocket and API architectures that power AI-driven patent generation and real-time
              CRM platforms.
            </p>
          </div>
          <div class="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <p class="mb-1 text-[11px] uppercase tracking-[0.18em] text-slate-400">Leadership</p>
            <p class="font-medium">
              Led teams of up to 8 engineers, owning technical strategy, code quality, and end-to-end product delivery
              for core initiatives.
            </p>
          </div>
          <div class="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <p class="mb-1 text-[11px] uppercase tracking-[0.18em] text-slate-400">Impact</p>
            <p class="font-medium">
              Improved backend latency by 40%, boosted order throughput by 50%, and maintained 99.9% uptime for
              high-traffic systems with 10M+ users.
            </p>
          </div>
        </div>
      </Motion>
    </div>
  </section>
</template>

<script setup>
import { ABOUT_PARAGRAPHS as paragraphs } from "../constants/profile";
</script>

