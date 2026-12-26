// Serves the production build through the Worker (`wrangler dev`) and checks that every path responds as expected and
// that the character is drawn in a browser. Run `bun run build` first; needs agent-browser on the PATH (`nix develop`).
import { SITE_NAME } from '../frontend/src/lib/site';

// not 4173, the default of `vite preview`: another project may be using it
const PORT = 8799;
const ORIGIN = `http://localhost:${PORT}`;
const START_TIMEOUT_MS = 60_000;
// agent-browser resends a command that takes about 30 seconds, and then hangs: stay below that
const BROWSER_TIMEOUT_MS = 20_000;

const PATHS = [
  { path: '/', status: 200, text: SITE_NAME },
  { path: '/teapot', status: 418, text: SITE_NAME },
  { path: '/404', status: 404, text: SITE_NAME },
  { path: '/smoke-test-not-found', status: 404, text: SITE_NAME },
  { path: '/manifest.json', status: 200, text: SITE_NAME },
  { path: '/robots.txt', status: 200, text: 'Sitemap:' },
  { path: '/sitemap-index.xml', status: 200, text: '<sitemapindex' },
];

// an older server left on the port would be tested in place of this build
const portInUse = await fetch(ORIGIN).then(
  () => true,
  () => false
);
if (portInUse) throw new Error(`port ${PORT} is already in use`);

const server = Bun.spawn(['node_modules/.bin/wrangler', 'dev', '--port', `${PORT}`], {
  cwd: `${import.meta.dir}/../backend`,
  // its own process group: wrangler leaves the processes it starts running when only it is stopped
  detached: true,
  stdin: 'ignore',
  stdout: 'inherit',
  stderr: 'inherit',
});

const waitForServer = async (): Promise<void> => {
  const deadline = Date.now() + START_TIMEOUT_MS;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) throw new Error('the server exited early');
    try {
      await fetch(ORIGIN);
      return;
    } catch {
      await Bun.sleep(500);
    }
  }
  throw new Error('the server did not start in time');
};

const checkPath = async ({ path, status, text }: (typeof PATHS)[number]): Promise<boolean> => {
  const response = await fetch(`${ORIGIN}${path}`);
  const ok = response.status === status && (await response.text()).includes(text);
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${path} -> ${response.status} (expected ${status})`);
  return ok;
};

const browser = async (...args: string[]): Promise<boolean> => {
  const command = Bun.spawn(['agent-browser', ...args], {
    env: {
      ...process.env,
      AGENT_BROWSER_SESSION: 'nekomai-smoke-test',
      AGENT_BROWSER_DEFAULT_TIMEOUT: `${BROWSER_TIMEOUT_MS}`,
    },
    stdout: 'inherit',
    stderr: 'inherit',
  });
  return (await command.exited) === 0;
};

/** The canvas is marked `data-drawn` once her first frame is on screen (frontend/src/components/Character.tsx). */
const checkCharacter = async (): Promise<boolean> => {
  try {
    const drawn =
      (await browser('open', ORIGIN)) &&
      (await browser('wait', '--fn', "document.querySelector('canvas[data-drawn]') !== null"));
    if (!drawn) await browser('console');
    console.log(`${drawn ? 'OK  ' : 'FAIL'} the character is drawn`);
    return drawn;
  } finally {
    await browser('close');
  }
};

let passed = false;
try {
  await waitForServer();
  const responses = await Promise.all(PATHS.map(checkPath));
  const character = await checkCharacter();
  passed = character && responses.every(Boolean);
} catch (error) {
  console.error(error);
} finally {
  if (server.exitCode === null) process.kill(-server.pid);
  await server.exited;
}

process.exit(passed ? 0 : 1);
