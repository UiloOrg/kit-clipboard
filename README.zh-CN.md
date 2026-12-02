# 剪贴板 @uilo/kit-clipboard

[English](https://github.com/UiloOrg/kit-clipboard/blob/main/README.md) | 简体中文

> 自动生成，请修改包内 `content/zh-CN.md` 后运行 `pnpm docs:gen`。

复制与读取系统剪贴板：优先使用异步 Clipboard API，不可用时回退到临时 textarea。

- 分类：前端函数
- 起始版本：0.1.1
- 仓库：[UiloOrg/kit-clipboard](https://github.com/UiloOrg/kit-clipboard)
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

## API

### 函数

#### `copyText`

```ts
copyText(text: string): Promise<boolean>
```

将文本写入系统剪贴板：优先使用异步 Clipboard API，失败或不可用时回退到临时 textarea。

| 参数   | 类型     | 默认值 | 说明           |
| ------ | -------- | ------ | -------------- |
| `text` | `string` | —      | 要复制的文本。 |

**返回值**：`Promise<boolean>` — 写入成功返回 `true`。

#### `readText`

```ts
readText(): Promise<string>
```

从系统剪贴板读取文本；依赖异步 Clipboard API。

**返回值**：`Promise<string>` — 剪贴板文本。
