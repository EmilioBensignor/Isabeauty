<template>
  <section id="sobre" class="min-h-[80vh] grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
    <!-- Imagen editorial -->
    <div class="relative overflow-hidden min-h-[50vh] lg:min-h-full" data-animate="left">
      <NuxtImg
        src="https://images.unsplash.com/photo-1487412947147-5cebf100d293?w=900&q=85"
        alt="Isa Beauty campaña editorial"
        class="w-full h-full object-cover object-top"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-transparent to-brand-plum/20" />
    </div>

    <!-- Contenido de texto -->
    <div
      class="bg-brand-plum flex flex-col items-start justify-center px-12 md:px-16 py-20"
      data-animate="right"
    >
      <span class="section-label text-brand-champagne/70 mb-6">La marca</span>

      <blockquote class="font-heading text-4xl md:text-5xl text-white font-medium leading-[1.1] mb-8">
        "Belleza que se siente, no que<br class="hidden md:block" /> se demuestra."
      </blockquote>

      <p class="font-body text-base text-white/65 leading-relaxed max-w-md mb-8">
        Isa Beauty nació de la convicción de que cada mujer tiene una belleza propia que merece ser celebrada. Nuestros cosméticos no transforman — <em>revelan</em>. Cada fórmula está pensada para acompañarte, no para cubrirte.
      </p>

      <p class="font-body text-sm text-white/50 leading-relaxed max-w-md mb-10">
        Creados en Argentina, inspirados en las tendencias globales del skincare y el maquillaje contemporáneo.
      </p>

      <a
        href="#"
        class="font-body text-sm font-medium text-brand-champagne border-b border-brand-champagne pb-1 hover:text-brand-gold hover:border-brand-gold transition-colors duration-300 tracking-wider uppercase"
      >
        Conocé la marca →
      </a>
    </div>
  </section>
</template>
