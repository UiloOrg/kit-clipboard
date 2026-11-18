import { afterEach, describe, expect, it, vi } from 'vitest';

import { copyText, readText } from '../src';

afterEach(() => {
  vi.restoreAllMocks();
  document.querySelectorAll('textarea').forEach((element) => element.remove());
});

describe('copyText', () => {
  it('优先使用 Clipboard API', async () => {
    const writeText = vi
      .spyOn(navigator.clipboard, 'writeText')
      .mockResolvedValue(undefined);
    await expect(copyText('hello')).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith('hello');
  });

  it('Clipboard API 失败时回退 execCommand', async () => {
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
    const execCommand = vi.spyOn(document, 'execCommand').mockReturnValue(true);
    await expect(copyText('fallback')).resolves.toBe(true);
    expect(execCommand).toHaveBeenCalledWith('copy');
    expect(document.querySelectorAll('textarea')).toHaveLength(0);
  });

  it('两种方式都失败时抛出异常', async () => {
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
    vi.spyOn(document, 'execCommand').mockReturnValue(false);
    await expect(copyText('nope')).rejects.toThrow('Failed to copy text');
  });
});

describe('readText', () => {
  it('读取 Clipboard API 文本', async () => {
    vi.spyOn(navigator.clipboard, 'readText').mockResolvedValue('pasted');
    await expect(readText()).resolves.toBe('pasted');
  });

  it('不支持时抛出异常', async () => {
    const clipboard = navigator.clipboard;
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
    await expect(readText()).rejects.toThrow('Clipboard read is not supported');
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: clipboard });
  });
});
