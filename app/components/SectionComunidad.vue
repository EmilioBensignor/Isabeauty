<script setup>
const gridImages = [
  { id: 1, seed: 10, alt: 'Look de makeup natural' },
  { id: 2, seed: 20, alt: 'Skincare routine' },
  { id: 3, seed: 30, alt: 'Lifestyle beauty' },
  { id: 4, seed: 40, alt: 'Labial nude look' },
  { id: 5, seed: 50, alt: 'Base skin tint' },
  { id: 6, seed: 60, alt: 'Makeup editorial' },
]

useScrollAnimation()
</script>

<template>
  <section class="py-24 px-6 bg-brand-cream">
    <div class="max-w-7xl mx-auto">
      <!-- Encabezado -->
      <div class="text-center mb-12" data-animate>
        <p class="section-label mb-3">Comunidad</p>
        <h2 class="section-heading">Seguinos en Instagram</h2>
        <div class="decorative-line" />
        <p class="mt-4 font-body text-brand-mauve text-sm tracking-widest">@isabeauty.ar</p>
      </div>

      <!-- Grid Instagram -->
      <div class="grid grid-cols-3 md:grid-cols-6 gap-2 mb-10" data-animate data-delay="100">
        <a
          v-for="img in gridImages"
          :key="img.id"
          href="#"
          class="relative group overflow-hidden aspect-square rounded-2xl"
        >
          <NuxtImg
            :src="`https://picsum.photos/seed/${img.seed}/400/400`"
            :alt="img.alt"
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-brand-rose/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Icon name="ph:instagram-logo" class="text-white text-2xl" />
          </div>
        </a>
      </div>

      <!-- CTA -->
      <div class="text-center" data-animate data-delay="200">
        <a
          href="#"
          class="inline-flex items-center gap-2 px-8 py-3.5 border border-brand-plum text-brand-plum font-body text-sm font-medium tracking-widest uppercase rounded-full hover:bg-brand-plum hover:text-white transition-all duration-300"
        >
          <Icon name="ph:instagram-logo" class="text-lg" />
          Seguir en Instagram
        </a>
      </div>
    </div>
  </section>
</template>
