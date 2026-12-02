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
