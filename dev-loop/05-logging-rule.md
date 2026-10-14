# 05 — Logging Rule (mandatory, like the launcher)

**If an action isn't logged, you're testing blind.**

- Each app has `src/logger.ts` → `log()` / `logError()` with stable `[AppName]` prefix.
- Log: screen opens, every button/tap, every async result (OK and failed), permission grant/deny, state changes.
- Errors via `logError()` — never silent `catch {}`.
- Watch window default = **all logs from app pid** (JS `ReactNativeJS` + native + Expo internals + crashes, nothing from other apps). `-Filtered` = quiet 3-tag view (JS + `$NativeTag` + crashes).
- Keep prefix stable — scripts and troubleshooting depend on it.

Template: `../kit/logger.ts`. Change only `PREFIX`.

```ts
const PREFIX = '[MyApp]'
export function log(...args: unknown[]): void { console.log(PREFIX, ...args) }
export function logError(...args: unknown[]): void { console.error(PREFIX, ...args) }
```

Why: decisions come from evidence. With logs you see what phone did; without them you guess from blank screen.
