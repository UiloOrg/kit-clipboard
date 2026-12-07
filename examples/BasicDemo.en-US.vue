<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UInput } from '@uilo/kit-input';
import { ref } from 'vue';

import { copyText, readText } from '@uilo/kit-clipboard';

const input = ref('Uilo clipboard demo');
const message = ref('');
const error = ref('');

const copy = async () => {
  error.value = '';
  try {
    await copyText(input.value);
    message.value = 'Copied to clipboard';
  } catch (reason) {
    message.value = '';
    error.value = reason instanceof Error ? reason.message : String(reason);
  }
};

const paste = async () => {
  error.value = '';
  try {
    const text = await readText();
    message.value = text ? `Clipboard: ${text}` : 'Clipboard is empty';
  } catch (reason) {
    message.value = '';
    error.value = reason instanceof Error ? reason.message : String(reason);
  }
};
</script>

<template>
  <div class="clipboard-demo">
    <UInput v-model="input" class="clipboard-demo__input" aria-label="Text to copy" />
    <div class="clipboard-demo__actions">
      <UButton @click="copy">Copy</UButton>
      <UButton variant="secondary" @click="paste">Read clipboard</UButton>
    </div>
    <p v-if="error" class="clipboard-demo__error">{{ error }}</p>
    <p v-else-if="message" class="clipboard-demo__message">{{ message }}</p>
  </div>
</template>

<style scoped>
.clipboard-demo {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-3);
}

.clipboard-demo__input {
  max-width: min(100%, var(--uilo-size-320));
}

.clipboard-demo__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.clipboard-demo__message,
.clipboard-demo__error {
  margin: 0;
  font-size: var(--uilo-font-size-13);
}

.clipboard-demo__message {
  color: var(--uilo-color-text-secondary);
}

.clipboard-demo__error {
  color: var(--uilo-color-state-danger);
}
</style>
