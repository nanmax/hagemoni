<script setup lang="ts">
import { ref } from 'vue'
import TagTag from './TagTag.vue'

const inputValue = ref<string>('')
const tags = ref<string[]>([])

const addTag = () => {
  const newTag = inputValue.value.trim()

  if (!newTag) {
    return
  }

  const isDuplicate = tags.value.includes(newTag)

  if (isDuplicate) {
    inputValue.value = ''
    return
  }

  tags.value.push(newTag)
  inputValue.value = ''
}

const removeTag = (index: number) => {
  tags.value.splice(index, 1)
}
</script>

<template>
  <div class="tag-input-wrapper">
    <label class="label">Tags</label>

    <input
      v-model="inputValue"
      class="tag-input"
      type="text"
      placeholder="Type a tag and press Enter"
      aria-label="Add a tag"
      @keydown.enter.prevent="addTag"
    />

    <ul v-if="tags.length" class="tag-list" role="list">
      <TagTag
        v-for="(tag, index) in tags"
        :key="`${tag}-${index}`"
        :label="tag"
        @remove="removeTag(index)"
      />
    </ul>
  </div>
</template>

<style scoped>
.tag-input-wrapper {
  max-width: 500px;
  margin: 40px auto;
  padding: 24px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  font-family: Arial, sans-serif;
}

.label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
}

.tag-input {
  width: 100%;
  box-sizing: border-box;
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0;
  margin: 16px 0 0;
  list-style: none;
}
</style>