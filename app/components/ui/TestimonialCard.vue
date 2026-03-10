<script setup>
defineProps({
  testimonio: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="flex flex-col gap-4 p-7 bg-white rounded-3xl shadow-sm border border-brand-blush/50">
    <!-- Estrellas -->
    <div class="flex gap-1">
      <Icon
        v-for="i in testimonio.rating"
        :key="i"
        name="ph:star-fill"
        class="text-brand-gold text-base"
      />
    </div>

    <!-- Texto -->
    <p class="font-heading text-lg italic text-brand-plum leading-relaxed flex-1">
      "{{ testimonio.text }}"
    </p>

    <!-- Autora -->
    <div class="flex items-center gap-3 pt-3 border-t border-brand-blush">
      <NuxtImg
        :src="testimonio.avatar"
        :alt="testimonio.name"
        class="w-11 h-11 rounded-full object-cover border-2 border-brand-rose"
        loading="lazy"
      />
      <div>
        <p class="font-body font-medium text-sm text-brand-plum">{{ testimonio.name }}</p>
        <p class="font-body text-xs text-brand-mauve">{{ testimonio.location }}</p>
      </div>
    </div>
  </div>
</template>
