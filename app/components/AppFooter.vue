<script setup>
const navLinks = ['Productos', 'Colección', 'Sobre la marca', 'Comunidad', 'Blog']
const socialLinks = [
  { name: 'Instagram', icon: 'ph:instagram-logo', href: '#' },
  { name: 'TikTok', icon: 'ph:tiktok-logo', href: '#' },
  { name: 'Pinterest', icon: 'ph:pinterest-logo', href: '#' },
]
</script>

<template>
  <footer class="bg-brand-plum text-white">
    <div class="max-w-7xl mx-auto px-6 py-16">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <!-- Columna 1: Marca -->
        <div class="flex flex-col gap-5">
          <div>
            <span class="font-heading text-3xl font-medium tracking-wide text-white">Isa</span>
            <span class="font-heading text-3xl font-medium tracking-wide text-brand-champagne"> Beauty</span>
          </div>
          <p class="font-body text-sm text-white/60 leading-relaxed max-w-xs">
            Cosméticos de autor para la mujer moderna. Formulados con ingredientes de calidad, pensados para realzar tu belleza única.
          </p>
          <div class="flex items-center gap-4 mt-2">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.href"
              :aria-label="social.name"
              class="text-white/50 hover:text-brand-champagne transition-colors duration-300"
            >
              <Icon :name="social.icon" class="text-xl" />
            </a>
          </div>
        </div>

        <!-- Columna 2: Links -->
        <div class="flex flex-col gap-4">
          <h4 class="font-body text-xs tracking-[0.25em] uppercase text-brand-champagne mb-1">Navegar</h4>
          <a
            v-for="link in navLinks"
            :key="link"
            href="#"
            class="font-body text-sm text-white/60 hover:text-brand-champagne transition-colors duration-300"
          >
            {{ link }}
          </a>
        </div>

        <!-- Columna 3: Contacto -->
        <div class="flex flex-col gap-4">
          <h4 class="font-body text-xs tracking-[0.25em] uppercase text-brand-champagne mb-1">Contacto</h4>
          <a href="mailto:hola@isabeauty.com.ar" class="font-body text-sm text-white/60 hover:text-brand-champagne transition-colors duration-300">
            hola@isabeauty.com.ar
          </a>
          <p class="font-body text-sm text-white/60">Buenos Aires, Argentina</p>
          <div class="mt-4 pt-4 border-t border-white/10">
            <p class="font-body text-xs text-white/40 leading-relaxed">
              Unite a nuestra comunidad y recibí novedades, lanzamientos exclusivos y tips de belleza.
            </p>
          </div>
        </div>
      </div>

      <!-- Línea divisoria -->
      <div class="border-t border-brand-champagne/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="flex flex-col gap-1">
          <p class="font-body text-xs text-white/40">
            © 2026 Isa Beauty. Todos los derechos reservados.
          </p>
          <p class="font-body text-xs text-white/30">
            Sitio web diseñado y desarrollado por Emilio Bensignor ·
            <a href="mailto:liobensignor@gmail.com" class="hover:text-brand-champagne transition-colors duration-300">liobensignor@gmail.com</a>
          </p>
        </div>
        <div class="flex items-center gap-6">
          <a href="#" class="font-body text-xs text-white/40 hover:text-white/70 transition-colors">Política de privacidad</a>
          <a href="#" class="font-body text-xs text-white/40 hover:text-white/70 transition-colors">Términos de uso</a>
        </div>
      </div>
    </div>
  </footer>
</template>
