<template>
  <section id="contact" class="bg-slate-950">
    <div class="mx-auto max-w-4xl px-6 py-16 lg:py-20">
      <Motion
        tag="div"
        class="space-y-6"
        :initial="{ opacity: 0, y: 24 }"
        :in-view="{ opacity: 1, y: 0 }"
        :in-view-options="{ once: true, amount: 0.3 }"
        :transition="{ duration: 0.5 }"
      >
        <div class="space-y-3">
          <h2 class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Contact</h2>
          <h3 class="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Let’s talk about building something impactful.
          </h3>
          <p class="max-w-xl text-xs text-slate-400">
            Best fit for roles where you need someone to own architecture, execution, and delivery across the stack—
            from the first API to production rollout.
          </p>
        </div>

        <div class="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div class="space-y-4 text-sm text-slate-300">
            <p class="text-xs font-medium text-slate-400">Direct</p>
            <div class="space-y-1 text-sm">
              <a :href="`mailto:${profile.email}`" class="block text-slate-100 hover:text-brand-400">
                {{ profile.email }}
              </a>
              <p class="text-slate-400">{{ profile.location }}</p>
            </div>
            <div class="mt-4 flex flex-wrap gap-3 text-xs">
              <a
                :href="profile.github"
                target="_blank"
                rel="noreferrer"
                class="inline-flex items-center gap-1 text-slate-200 hover:text-brand-400"
              >
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                :href="profile.linkedin"
                target="_blank"
                rel="noreferrer"
                class="inline-flex items-center gap-1 text-slate-200 hover:text-brand-400"
              >
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <form
            class="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-sm"
            @submit.prevent="handleSubmit"
            aria-label="Contact form"
          >
            <div>
              <label for="name" class="mb-1 block text-xs font-medium text-slate-300">Name</label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                required
                class="block w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-brand-500"
              />
            </div>
            <div>
              <label for="email" class="mb-1 block text-xs font-medium text-slate-300">Email</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                required
                class="block w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-brand-500"
              />
            </div>
            <div>
              <label for="message" class="mb-1 block text-xs font-medium text-slate-300">Message</label>
              <textarea
                id="message"
                v-model="form.message"
                rows="4"
                required
                class="block w-full resize-none rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-brand-500"
              ></textarea>
            </div>
            <button
              type="submit"
              class="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-brand-600 to-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-brand-900/40 transition hover:from-brand-500 hover:to-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
              :disabled="submitting"
            >
              <span v-if="!submitting">Send message</span>
              <span v-else>Sending…</span>
            </button>
            <p v-if="status" class="text-xs text-emerald-300">
              {{ status }}
            </p>
          </form>
        </div>
      </Motion>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
import { PROFILE as profile } from "../constants/profile";

const form = ref({
  name: "",
  email: "",
  message: ""
});

const submitting = ref(false);
const status = ref("");

const handleSubmit = async () => {
  const formId = profile.formspreeFormId?.trim();

  if (!formId) {
    // Fallback: open default mail client with pre-filled message
    const subject = encodeURIComponent(`Portfolio contact from ${form.value.name}`);
    const body = encodeURIComponent(
      `${form.value.message}\n\n---\nFrom: ${form.value.name}\nEmail: ${form.value.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    status.value = "Opening your email client. Send the email to reach me.";
    return;
  }

  submitting.value = true;
  status.value = "";

  try {
    const res = await fetch(`https://formspree.io/f/${formId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: form.value.name,
        email: form.value.email,
        message: form.value.message,
        _replyto: form.value.email
      })
    });

    if (res.ok) {
      status.value = "Thanks for reaching out. I'll get back to you shortly.";
      form.value = { name: "", email: "", message: "" };
    } else {
      const data = await res.json().catch(() => ({}));
      status.value = data.error || "Something went wrong. Please try again or email me directly.";
    }
  } catch (e) {
    status.value = "Something went wrong. Please try again or email me directly.";
  } finally {
    submitting.value = false;
  }
};
</script>

