<script setup>
const props = defineProps({
  producto: {
    type: Object,
    required: true
  }
})

function formatPrice(price) {
  return '$ ' + price.toLocaleString('es-AR')
}
</script>

<template>
  <div class="group relative flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 cursor-pointer">
    <!-- Badge -->
    <div
      v-if="producto.badge"
      class="absolute top-4 left-4 z-10 px-3 py-1 bg-brand-gold text-white text-xs font-body font-medium tracking-wider rounded-full"
    >
      {{ producto.badge }}
    </div>

    <!-- Imagen -->
    <div class="overflow-hidden aspect-[3/4] bg-brand-blush">
      <NuxtImg
        :src="producto.image"
        :alt="producto.name"
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
        sizes="sm:100vw md:50vw lg:33vw"
      />
    </div>

    <!-- Contenido -->
    <div class="flex flex-col flex-1 p-5 gap-2">
      <span class="section-label">{{ producto.category }}</span>
      <h3 class="font-heading text-xl text-brand-plum leading-tight">{{ producto.name }}</h3>
      <p class="text-sm text-brand-mauve font-body leading-relaxed flex-1">{{ producto.description }}</p>

      <!-- Precio y botón -->
      <div class="flex items-center justify-between mt-3 pt-3 border-t border-brand-blush">
        <span class="font-heading text-xl text-brand-gold font-medium">{{ formatPrice(producto.price) }}</span>
        <button class="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 px-5 py-2 bg-brand-plum text-white text-xs font-body font-medium tracking-widest uppercase rounded-full hover:bg-brand-gold hover:text-brand-plum">
          Agregar
        </button>
      </div>
    </div>
  </div>
</template>
