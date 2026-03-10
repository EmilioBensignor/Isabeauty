<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
    <!-- Imagen de fondo -->
    <div class="absolute inset-0 z-0">
      <NuxtImg
        src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1800&q=85"
        alt="Isa Beauty editorial"
        class="w-full h-full object-cover object-center"
        loading="eager"
        preload
      />
      <!-- Overlay gradiente -->
      <div class="absolute inset-0 bg-gradient-to-b from-brand-plum/70 via-brand-plum/50 to-brand-plum/80" />
    </div>

    <!-- Contenido central -->
    <div class="relative z-10 text-center px-6 max-w-4xl mx-auto">
      <!-- Etiqueta -->
      <div class="hero-label mb-6">
        <span class="font-body text-xs tracking-[0.3em] uppercase text-brand-champagne border border-brand-champagne/50 px-5 py-2 rounded-full">
          Nueva Colección 2026
        </span>
      </div>

      <!-- Título principal -->
      <h1 class="hero-title font-heading text-6xl sm:text-7xl md:text-8xl font-medium text-white leading-[1.05] mb-6">
        Tu belleza,<br />
        <em class="text-brand-champagne not-italic">sin filtros.</em>
      </h1>

      <!-- Subtítulo -->
      <p class="hero-subtitle font-body text-lg text-white/75 max-w-lg mx-auto mb-10 leading-relaxed">
        Cosméticos pensados para la mujer que sos. Formulados para realzar tu esencia, no para ocultarla.
      </p>

      <!-- CTAs -->
      <div class="hero-ctas flex flex-col sm:flex-row items-center justify-center gap-4">
        <a href="#productos" class="btn-outline-white px-10 py-3.5">
          Explorar colección
        </a>
        <a href="#sobre" class="font-body text-sm text-white/60 hover:text-white transition-colors duration-300 tracking-wider">
          Nuestra historia →
        </a>
      </div>
    </div>

    <!-- Indicador de scroll -->
    <div class="hero-scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
      <span class="font-body text-xs tracking-[0.2em] uppercase text-white/40">Scroll</span>
      <Icon name="ph:arrow-down" class="text-white/40 text-lg" />
    </div>
  </section>
</template>
