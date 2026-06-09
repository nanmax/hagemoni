<script setup lang="ts">
defineProps<{
  label: string
}>()

const emit = defineEmits<{
  remove: []
}>()
</script>

<template>
  <li class="tag-item" role="listitem">
    <span>{{ label }}</span>

    <button
      type="button"
      class="remove-button"
      :aria-label="`Remove tag ${label}`"
      @click="emit('remove')"
    >
      ×
    </button>
  </li>
</template>

<style scoped>
.tag-item {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #e5e7eb;
  color: #111827;
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 14px;
}

.remove-button {
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
}
</style>