<script setup>
import { useScrollAnimation } from '../composables/useScrollAnimation'

const pilares = [
  {
    icon: 'ph:leaf',
    title: 'Ingredientes naturales',
    description: 'Sin parabenos ni sulfatos. Formulados para cuidar tu piel mientras te embellecés.',
  },
  {
    icon: 'ph:heart',
    title: 'Cruelty free',
    description: 'Nunca testeados en animales. Porque la belleza ética es la única que nos importa.',
  },
  {
    icon: 'ph:sparkle',
    title: 'Alta pigmentación',
    description: 'Colores intensos y duraderos que resisten el día sin perder su vivacidad.',
  },
  {
    icon: 'ph:recycle',
    title: 'Packaging sustentable',
    description: 'Comprometidas con el planeta, desde la fórmula hasta el envase.',
  },
]

useScrollAnimation()
</script>

<template>
  <section id="coleccion" class="py-24 px-6 bg-brand-cream">
    <div class="max-w-7xl mx-auto">
      <!-- Encabezado -->
      <div class="text-center mb-16" data-animate>
        <p class="section-label mb-3">Nuestra filosofía</p>
        <h2 class="section-heading">Por qué elegir Isa Beauty</h2>
        <div class="decorative-line" />
      </div>

      <!-- Grid de pilares -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div
          v-for="(pilar, index) in pilares"
          :key="pilar.title"
          class="flex flex-col items-center text-center gap-4 p-8 bg-white rounded-3xl shadow-sm hover:shadow-md transition-shadow duration-300"
          data-animate
          :data-delay="(index * 100).toString()"
        >
          <!-- Ícono -->
          <div class="w-16 h-16 rounded-2xl bg-brand-blush flex items-center justify-center">
            <Icon :name="pilar.icon" class="text-2xl text-brand-mauve" />
          </div>
          <h3 class="font-heading text-xl text-brand-plum font-medium">{{ pilar.title }}</h3>
          <p class="font-body text-sm text-brand-mauve leading-relaxed">{{ pilar.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
