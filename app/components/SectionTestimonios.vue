<script setup>
import { testimonios } from '../data/testimonios'
import { useScrollAnimation } from '../composables/useScrollAnimation'

useScrollAnimation()
</script>

<template>
  <section id="comunidad" class="py-24 px-6 bg-brand-white">
    <div class="max-w-7xl mx-auto">
      <!-- Encabezado -->
      <div class="text-center mb-5" data-animate>
        <p class="section-label mb-3">Reseñas</p>
        <h2 class="section-heading">Amadas por miles</h2>
        <div class="decorative-line" />
      </div>

      <!-- Rating agregado -->
      <div class="flex flex-col items-center gap-2 mb-14" data-animate data-delay="100">
        <div class="flex items-center gap-1 mt-4">
          <Icon v-for="i in 5" :key="i" name="ph:star-fill" class="text-brand-gold text-xl" />
        </div>
        <p class="font-heading text-lg italic text-brand-mauve">
          4.9 de 5 · +10.000 reseñas de clientas
        </p>
      </div>

      <!-- Grid de testimonios -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(testimonio, index) in testimonios"
          :key="testimonio.id"
          data-animate
          :data-delay="(index * 100).toString()"
        >
          <UiTestimonialCard :testimonio="testimonio" />
        </div>
      </div>
    </div>
  </section>
</template>
