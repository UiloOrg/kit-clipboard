import '../../../../commons/tokens/src/styles/tokens.css';
import { copyText, readText } from '@uilo/kit-clipboard';

const root = document.querySelector<HTMLElement>('#app');
if (!root) throw new Error('Missing #app');

root.innerHTML = `
  <section id="clipboard-demo" class="demo">
    <h1>Clipboard</h1>
    <p class="demo__hint">在真实浏览器中验证 Clipboard API、回退复制与异常分支。</p>
    <button id="clipboard-run" type="button">运行剪贴板场景</button>
    <pre id="clipboard-log" class="demo__log">ready</pre>
  </section>
`;

const log = document.querySelector<HTMLPreElement>('#clipboard-log');
const runButton = document.querySelector<HTMLButtonElement>('#clipboard-run');
if (!log || !runButton) throw new Error('Missing clipboard demo nodes');

type Recorder = (key: string, value: string) => void;

const entries: string[] = [];
const record: Recorder = (key, value) => {
  entries.push(`${key}=${value}`);
  log.textContent = entries.join('\n');
};

const stats = { execCalls: 0 };

const execTrue = (): boolean => {
  stats.execCalls += 1;
  return true;
};

const withProperty = async <T>(
  target: object,
  key: PropertyKey,
  value: unknown,
  work: () => T | Promise<T>,
): Promise<T> => {
  const descriptor = Object.getOwnPropertyDescriptor(target, key);
  Object.defineProperty(target, key, { configurable: true, value });
  try {
    return await work();
  } finally {
    if (descriptor) Object.defineProperty(target, key, descriptor);
    else Reflect.deleteProperty(target, key);
  }
};

const capture = async (work: () => Promise<unknown>): Promise<string> => {
  try {
    await work();
    return 'no-error';
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
};

const captureReadError = (): Promise<string> => capture(readText);

const captureCopyError = (): Promise<string> => capture(() => copyText('fail'));

const runApiScenario = async (write: Recorder): Promise<void> => {
  const store = { value: '' };
  const clipboard = {
    writeText: async (text: string): Promise<void> => {
      store.value = text;
    },
    readText: async (): Promise<string> => store.value,
  };
  await withProperty(navigator, 'clipboard', clipboard, async () => {
    write('apiCopy', String(await copyText('api-text')));
    write('apiRead', await readText());
  });
};

const rejectedClipboard = {
  writeText: async (): Promise<void> => {
    throw new Error('denied');
  },
};

const runFallbackScenario = async (write: Recorder): Promise<void> => {
  await withProperty(navigator, 'clipboard', rejectedClipboard, async () => {
    await withProperty(document, 'execCommand', execTrue, async () => {
      write('fallbackCopy', String(await copyText('fallback-text')));
    });
  });
};

const runMissingClipboardScenario = async (write: Recorder): Promise<void> => {
  await withProperty(navigator, 'clipboard', undefined, async () => {
    await withProperty(document, 'execCommand', execTrue, async () => {
      write('missingApiCopy', String(await copyText('missing-api')));
      write('readError', await captureReadError());
    });
    await withProperty(
      document,
      'execCommand',
      () => false,
      async () => {
        write('copyError', await captureCopyError());
      },
    );
  });
};

const runScenarios = async (): Promise<void> => {
  await runApiScenario(record);
  await runFallbackScenario(record);
  await runMissingClipboardScenario(record);
  record('execCalls', String(stats.execCalls));
  record('textareas', String(document.querySelectorAll('textarea').length));
};

const runAll = async (): Promise<void> => {
  runButton.disabled = true;
  log.dataset.done = 'false';
  try {
    await runScenarios();
    log.dataset.done = 'true';
  } catch (error) {
    record('fatal', error instanceof Error ? error.message : String(error));
  } finally {
    runButton.disabled = false;
  }
};

runButton.addEventListener('click', () => {
  void runAll();
});
