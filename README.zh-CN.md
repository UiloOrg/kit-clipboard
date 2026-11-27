# @uilo/kit-clipboard

[English](https://github.com/UiloOrg/kit-clipboard/blob/main/README.md) | 简体中文

复制与读取系统剪贴板：优先使用异步 Clipboard API，不可用时回退到临时 textarea。

- 文档：[uilo.dev/zh-CN/components/kit-clipboard](https://uilo.dev/zh-CN/components/kit-clipboard)

## 安装

```bash
pnpm add @uilo/kit-clipboard
```

## 使用

```ts
import { copyText, readText } from '@uilo/kit-clipboard';

await copyText('要复制的内容');
const text = await readText();
```

- 仅在安全上下文（HTTPS / localhost）使用 Clipboard API；否则自动回退。
- 回退路径需要用户手势触发；两种方式都失败时抛出异常。
- `readText` 只依赖 Clipboard API，不支持时抛出异常。
- 不内置 toast 或按钮，反馈由调用方处理。
