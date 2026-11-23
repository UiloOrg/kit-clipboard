const fallbackCopy = (text: string): boolean => {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  try {
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    return document.execCommand('copy');
  } finally {
    textarea.remove();
  }
};

/**
 * 将文本写入系统剪贴板：优先使用异步 Clipboard API，失败或不可用时回退到临时 textarea。
 * @param text 要复制的文本。
 * @returns 写入成功返回 `true`。
 */
export const copyText = async (text: string): Promise<boolean> => {
  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard?.writeText &&
    window.isSecureContext
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // 无权限或无焦点时回退到 execCommand。
    }
  }
  if (!fallbackCopy(text)) throw new Error('Failed to copy text');
  return true;
};

/**
 * 从系统剪贴板读取文本；依赖异步 Clipboard API。
 * @returns 剪贴板文本。
 */
export const readText = async (): Promise<string> => {
  if (typeof navigator === 'undefined' || !navigator.clipboard?.readText) {
    throw new Error('Clipboard read is not supported');
  }
  return navigator.clipboard.readText();
};
