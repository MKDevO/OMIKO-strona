<template>
  <div :class="cardClasses">
    <div v-if="$slots.header" class="px-6 py-4 border-b border-gray-200">
      <slot name="header" />
    </div>

    <div class="px-6 py-4">
      <slot />
    </div>

    <div v-if="$slots.footer" class="px-6 py-4 border-t border-gray-200 bg-gray-50">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'elevated', 'outlined'].includes(value)
  },
  hoverable: {
    type: Boolean,
    default: false
  }
})

const cardClasses = computed(() => {
  const baseClasses = 'bg-surface rounded-lg transition-all'

  const variantClasses = {
    default: 'shadow',
    elevated: 'shadow-lg',
    outlined: 'border-2 border-gray-200'
  }

  const hoverClasses = props.hoverable ? 'hover:shadow-xl cursor-pointer' : ''

  return [
    baseClasses,
    variantClasses[props.variant],
    hoverClasses
  ].join(' ')
})
</script>
