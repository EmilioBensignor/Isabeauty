<script setup>
import { productos } from '../data/productos'
import { useScrollAnimation } from '../composables/useScrollAnimation'

useScrollAnimation()
</script>

<template>
  <section id="productos" class="py-24 px-6 bg-brand-white">
    <div class="max-w-7xl mx-auto">
      <!-- Encabezado -->
      <div class="text-center mb-16" data-animate data-delay="0">
        <p class="section-label mb-3">Destacados</p>
        <h2 class="section-heading">Productos Destacados</h2>
        <div class="decorative-line" />
        <p class="mt-5 font-heading text-xl italic text-brand-mauve">Formulados para vos.</p>
      </div>

      <!-- Grid de productos -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(producto, index) in productos"
          :key="producto.id"
          data-animate
          :data-delay="(index * 100).toString()"
        >
          <UiProductCard :producto="producto" />
        </div>
      </div>

      <!-- CTA ver todos -->
      <div class="text-center mt-14" data-animate data-delay="200">
        <a href="#" class="btn-primary">Ver toda la colección</a>
      </div>
    </div>
  </section>
</template>
