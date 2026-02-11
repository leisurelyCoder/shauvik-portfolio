<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <header class="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#hero" class="text-sm font-semibold text-slate-100">
          <span class="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[11px]">
            SR
          </span>
          <span class="hidden sm:inline">Shauvik Roy</span>
        </a>
        <nav class="flex items-center gap-4 text-xs text-slate-300">
          <a href="#about" class="hover:text-slate-50">About</a>
          <a href="#tech" class="hover:text-slate-50">Stack</a>
          <a href="#projects" class="hover:text-slate-50">Projects</a>
          <a href="#experience" class="hover:text-slate-50">Experience</a>
          <a href="#contact" class="hidden sm:inline hover:text-slate-50">Contact</a>
        </nav>
      </div>
    </header>

    <main>
      <HeroSection />
      <AboutSection />
      <TechStackSection />
      <ProjectsSection />
      <ExperienceSection />
      <AchievementsSection />
      <ContactSection />
    </main>

    <footer class="border-t border-slate-800 bg-slate-950">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-6 text-xs text-slate-500">
        <p>© {{ new Date().getFullYear() }} Shauvik Roy.</p>
        <p>Built with Vue, Tailwind, and Motion.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import HeroSection from "./components/HeroSection.vue";
import AboutSection from "./components/AboutSection.vue";
import TechStackSection from "./components/TechStackSection.vue";
import ProjectsSection from "./components/ProjectsSection.vue";
import ExperienceSection from "./components/ExperienceSection.vue";
import AchievementsSection from "./components/AchievementsSection.vue";
import ContactSection from "./components/ContactSection.vue";
</script>

