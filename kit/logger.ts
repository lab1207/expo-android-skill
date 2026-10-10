// Every app event prints as `[MyApp] ...` so it can be watched live:
// - in the Metro terminal (LOG lines)
// - on the phone via `watch-*.bat` / adb logcat (tag: ReactNativeJS)
// Keep the prefix stable — scripts and troubleshooting depend on it.
// TODO: replace [MyApp] with your app name, e.g. [SnapCart]
const PREFIX = '[MyApp]'

export function log(...args: unknown[]): void {
  console.log(PREFIX, ...args)
}

export function logError(...args: unknown[]): void {
  console.error(PREFIX, ...args)
}
