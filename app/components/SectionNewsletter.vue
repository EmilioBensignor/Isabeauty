<script setup>
const email = ref('')
const submitted = ref(false)

function handleSubmit() {
  if (email.value && email.value.includes('@')) {
    submitted.value = true
  }
}

useScrollAnimation()
</script>

<template>
  <section class="py-24 px-6 bg-gradient-to-b from-brand-blush to-brand-cream">
    <div class="max-w-xl mx-auto text-center">
      <div data-animate>
        <p class="section-label mb-3">Newsletter</p>
        <h2 class="font-heading text-4xl md:text-5xl font-medium text-brand-plum leading-tight mb-4">
          Entrá al mundo<br /><em class="text-brand-mauve">Isa Beauty</em>
        </h2>
        <p class="font-body text-brand-mauve text-base leading-relaxed mb-10 max-w-sm mx-auto">
          Novedades, lanzamientos exclusivos y ofertas solo para suscriptoras.
        </p>
      </div>

      <!-- Formulario -->
      <div data-animate data-delay="150">
        <Transition name="fade-swap" mode="out-in">
          <div v-if="!submitted" key="form">
            <form
              class="flex flex-col sm:flex-row gap-3 sm:gap-0 shadow-lg rounded-full overflow-hidden sm:overflow-visible"
              @submit.prevent="handleSubmit"
            >
              <input
                v-model="email"
                type="email"
                placeholder="Tu correo electrónico"
                class="flex-1 px-7 py-4 bg-white border border-brand-rose/30 sm:rounded-l-full font-body text-sm text-brand-plum placeholder-brand-rose/60 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent rounded-full sm:rounded-r-none"
                required
              />
              <button
                type="submit"
                class="px-8 py-4 bg-brand-plum text-white font-body text-sm font-medium tracking-widest uppercase sm:rounded-r-full rounded-full sm:rounded-l-none hover:bg-brand-gold hover:text-brand-plum transition-all duration-300 whitespace-nowrap"
              >
                Suscribirme
              </button>
            </form>
            <p class="mt-4 font-body text-xs text-brand-mauve/60">
              Sin spam. Podés darte de baja cuando quieras.
            </p>
          </div>

          <div v-else key="success" class="py-8 flex flex-col items-center gap-3">
            <div class="w-14 h-14 rounded-full bg-brand-rose/30 flex items-center justify-center mb-2">
              <Icon name="ph:check-circle" class="text-brand-mauve text-3xl" />
            </div>
            <h3 class="font-heading text-2xl text-brand-plum">¡Gracias por suscribirte!</h3>
            <p class="font-body text-sm text-brand-mauve">Pronto vas a recibir las últimas novedades de Isa Beauty.</p>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-swap-enter-active,
.fade-swap-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.fade-swap-enter-from,
.fade-swap-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
