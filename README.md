# Clipboard @uilo/kit-clipboard

English | [简体中文](https://github.com/UiloOrg/kit-clipboard/blob/main/README.zh-CN.md)

> Auto-generated. Edit `content/zh-CN.md` in this package, then run `pnpm docs:gen`.

Copy and read the system clipboard: prefers the async Clipboard API and falls back to a temporary textarea.

- Category：Functions
- Since：0.1.1
- Repository：[UiloOrg/kit-clipboard](https://github.com/UiloOrg/kit-clipboard)
- Documentation：[uilo.dev/components/kit-clipboard](https://uilo.dev/components/kit-clipboard)

## Install

```bash
pnpm add @uilo/kit-clipboard
```

## Examples

```vue
<script setup lang="ts">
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
    <input v-model="input" class="clipboard-demo__input" aria-label="Text to copy" />
    <div class="clipboard-demo__actions">
      <button type="button" class="clipboard-demo__button" @click="copy">Copy</button>
      <button
        type="button"
        class="clipboard-demo__button clipboard-demo__button--ghost"
        @click="paste"
      >
        Read clipboard
      </button>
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
  width: min(320px, 100%);
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
}

.clipboard-demo__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.clipboard-demo__button {
  padding: var(--uilo-space-2) var(--uilo-space-4);
  border: 1px solid transparent;
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-brand-600);
  color: var(--uilo-color-text-inverse);
  font-size: var(--uilo-font-size-13);
  cursor: pointer;
}

.clipboard-demo__button--ghost {
  border-color: var(--uilo-color-border-subtle);
  background: transparent;
  color: var(--uilo-color-text-primary);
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
```

## Usage

```ts
import { copyText, readText } from '@uilo/kit-clipboard';

await copyText('text to copy');
const text = await readText();
```

- The Clipboard API is used only in secure contexts (HTTPS / localhost); otherwise it falls back automatically.
- The fallback path needs a user gesture; when both paths fail, an error is thrown.
- `readText` relies on the Clipboard API only and throws when it is unsupported.
- No toast or button is embedded; feedback belongs to the caller.

## API

### Functions

#### `copyText`

```ts
copyText(text: string): Promise<boolean>
```

| Parameter | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `text`    | `string` | —       | —           |

**Returns**：`Promise<boolean>`

#### `readText`

```ts
readText(): Promise<string>
```

**Returns**：`Promise<string>`
