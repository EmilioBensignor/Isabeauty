<script setup>
const isScrolled = ref(false)
const isMenuOpen = ref(false)

const navLinks = [
  { label: 'Productos', href: '#productos' },
  { label: 'Colección', href: '#coleccion' },
  { label: 'Sobre la marca', href: '#sobre' },
  { label: 'Comunidad', href: '#comunidad' },
]

onMounted(() => {
  const handleScroll = () => {
    isScrolled.value = window.scrollY > 40
  }
  window.addEventListener('scroll', handleScroll, { passive: true })
  onUnmounted(() => window.removeEventListener('scroll', handleScroll))
})

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="isScrolled
      ? 'bg-brand-white/95 backdrop-blur-md shadow-sm border-b border-brand-blush'
      : 'bg-transparent'"
  >
    <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <!-- Logo -->
      <a href="#" class="flex items-center gap-2 group">
        <span
          class="font-heading text-2xl font-medium tracking-wide transition-colors duration-300"
          :class="isScrolled ? 'text-brand-plum' : 'text-white'"
        >
          Isa
        </span>
        <span
          class="font-heading text-2xl font-medium tracking-wide transition-colors duration-300"
          :class="isScrolled ? 'text-brand-gold' : 'text-brand-champagne'"
        >
          Beauty
        </span>
      </a>

      <!-- Nav desktop -->
      <nav class="hidden md:flex items-center gap-8">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="font-body text-sm tracking-wide transition-colors duration-300 hover:text-brand-gold"
          :class="isScrolled ? 'text-brand-mauve' : 'text-white/80'"
        >
          {{ link.label }}
        </a>
      </nav>

      <!-- CTA desktop -->
      <div class="hidden md:flex items-center gap-4">
        <a
          href="#productos"
          class="px-6 py-2.5 font-body text-sm font-medium tracking-widest uppercase rounded-full transition-all duration-300"
          :class="isScrolled
            ? 'bg-brand-plum text-white hover:bg-brand-gold hover:text-brand-plum'
            : 'bg-white/20 text-white border border-white/40 hover:bg-white hover:text-brand-plum backdrop-blur-sm'"
        >
          Comprar
        </a>
      </div>

      <!-- Hamburger mobile -->
      <button
        class="md:hidden p-2 rounded-lg transition-colors"
        :class="isScrolled ? 'text-brand-plum hover:bg-brand-blush' : 'text-white hover:bg-white/10'"
        @click="isMenuOpen = !isMenuOpen"
        aria-label="Abrir menú"
      >
        <Icon :name="isMenuOpen ? 'ph:x' : 'ph:list'" class="text-2xl" />
      </button>
    </div>

    <!-- Mobile menu -->
    <Transition name="mobile-menu">
      <div
        v-show="isMenuOpen"
        class="md:hidden fixed inset-0 top-20 bg-brand-white z-40 flex flex-col p-8 gap-6"
      >
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="font-heading text-3xl text-brand-plum border-b border-brand-blush pb-4 hover:text-brand-gold transition-colors"
          @click="closeMenu"
        >
          {{ link.label }}
        </a>
        <a
          href="#productos"
          class="mt-4 btn-primary text-center"
          @click="closeMenu"
        >
          Comprar ahora
        </a>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
