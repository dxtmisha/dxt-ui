---
name: centralized-error-handling-and-reporting
description: Mandatory replacement for console.error, console.warn, console.log, and raw throw new Error—route, handle, and throw structured errors via ErrorCenter, ErrorCenterThrow, and ErrorCenterError in @dxtmisha/functional-basic. Use whenever writing try/catch blocks, reporting or throwing errors, or registering group toast handlers and Sentry/telemetry callbacks.
---

# Centralized Error Handling Guide (`ErrorCenter`)

Mandatory instructions for AI coding assistants on error management in `@dxtmisha/functional-basic`.

---

## 1. 🔴 Mandatory Rule: Zero Direct Console Logging

> **STRICT PROHIBITION**: Direct error logging via `console.error()`, `console.warn()`, or `console.log()` is **FORBIDDEN** across all library and application code.
> **MANDATORY**: Every caught exception, validation failure, network error, or unexpected state **MUST** be routed strictly through `ErrorCenter.on(...)`.

---

## 2. Core Architecture

`ErrorCenter` is a static facade delegating to a request-isolated `ErrorCenterInstance` (via `ServerStorage`). For throwing structured errors after reporting, use `ErrorCenterThrow` / `ErrorCenterError`.

```typescript
import { ErrorCenter, type ErrorCenterInstance } from '@dxtmisha/functional-basic';

// 1. Static global access
ErrorCenter.on({ group: 'api', code: 'timeout' });

// 2. Class Dependency Injection (DI) pattern
export class MyService {
  constructor(
    private errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ) {}

  doAction() {
    try {
      // logic
    } catch (e) {
      this.errorCenter.on({ group: 'storage', code: 'error', details: e });
    }
  }
}
```

---

## 3. Error Structure (`ErrorCenterCauseItem`)

| Property | Type | Required | Description |
|---|---|:---:|---|
| `group` | `string \| undefined` | No | Domain category (`'api'`, `'intl'`, `'storage'`, `'auth'`, etc.). |
| `code` | `string` | **Yes** | Unique error code identifier within the group. |
| `priority` | `number` | No | Merge priority (default `500`). Higher priority overrides lower. |
| `label` | `string` | No | Short human-readable title / header. |
| `message` | `string` | No | Descriptive error message. |
| `details` | `unknown` | No | Raw error payload (Error instance, response data, context). |

---

## 4. Reporting vs Throwing (`ErrorCenter.on` & `ErrorCenterThrow`)

Use `ErrorCenter.on(...)` when logging/handling without throwing, and `ErrorCenterThrow.on(...)` / `ErrorCenterThrow.handle(...)` when you must both report and throw an `ErrorCenterError`:

```typescript
import { ErrorCenter, ErrorCenterError, ErrorCenterThrow } from '@dxtmisha/functional-basic';

// 1. Report without throwing
if (!isUserAuthorized) {
  ErrorCenter.on({
    group: 'auth',
    code: 'unauthorized',
    message: 'Session has expired.',
    details: { userId: '123' }
  });
}

// 2. Report and throw ErrorCenterError (return type: `never`)
function parseConfig(raw: string): Config {
  try {
    return JSON.parse(raw);
  } catch (error) {
    // Re-throws existing ErrorCenterError without double-reporting;
    // otherwise attaches `error` as `options.cause`, dispatches to ErrorCenter, and throws ErrorCenterError
    ErrorCenterThrow.handle(
      { group: 'transformation', code: 'error', details: error },
      error
    );
  }
}

// 3. Inspect caught ErrorCenterError
try {
  parseConfig('{invalid');
} catch (error) {
  if (error instanceof ErrorCenterError) {
    error.getGroup();   // 'transformation'
    error.getCode();    // 'error'
    error.getMessage(); // Merged message from stored cause (or code fallback)
    error.getDetails(); // Raw details payload
    error.getLabel();   // Optional label
    error.getCauseItem();
  }
}
```

- For custom DI instances, pass `new ErrorCenterThrowInstance(customErrorCenter)`.
- **Cause Merging (`priority`)**: Stored causes (`add` / `addList` prepend with `unshift`, default `priority: 500`) merge with incoming `cause` via `assign()`. Higher `priority` wins; on equal priority, incoming non-`undefined` fields override stored ones.

---

## 5. Built-in Standard Error Groups & Codes

Pre-registered in `errorCauseList` (no manual registration needed):

| Group | Codes | Description |
|---|---|---|
| `api` | `forbidden` (403), `notFound` (404), `offline`, `server` (500), `timeout`, `unauthorized` (401), `unknown`, `cacheClear`, `cacheGet`, `cacheRemove`, `cacheSet` | HTTP requests & API cache failures |
| `intl` | `datetime`, `display`, `number`, `plural`, `relative`, `invalid` | Internationalization & date parsing errors |
| `storage` | `context`, `error` | `DataStorage`, `CookieStorage`, `ServerStorage` |
| `broadcast` | `error` | Cross-tab `BroadcastChannel` communication |
| `clipboard` | `error` | Clipboard read / write operations |
| `hydration` | `error` | Server / client state hydration mismatches |
| `share` | `error` | Web Share API errors |
| `transformation` | `error` | Data serialization / parsing errors |
| `translate` | `error` | Localization dictionary loading |

---

## 6. Registration & Handlers

### 6.1 Registering Custom Causes (`add` / `addList`)
Store error templates in advance to keep code clean and decoupled:
```typescript
ErrorCenter.add({
  group: 'payment',
  code: 'INSUFFICIENT_FUNDS',
  label: 'Payment Failed',
  message: 'You have insufficient funds to complete this transaction.'
});

ErrorCenter.addList([
  { group: 'upload', code: 'TOO_LARGE', label: 'File Too Large', message: 'Max size is 10MB.' }
]);
```

### 6.2 Group Handlers (`addHandler` / `addHandlerList`)
Subscribe to specific groups (e.g., to trigger UI toasts or alerts):
```typescript
ErrorCenter.addHandler('api', (cause) => {
  showToast(cause.label || 'Network Error', cause.message);
});

// Fallback handler for unassigned groups
ErrorCenter.addHandler(undefined, (cause) => {
  showToast('Error', cause.message);
});
```

### 6.3 Universal Telemetry Callback (`addCallback`)
Invoked on **every** error event (ideal for Sentry, Datadog, logging services):
```typescript
ErrorCenter.addCallback((cause) => {
  Sentry.captureException(cause.details || new Error(cause.message), {
    tags: { group: cause.group, code: cause.code },
    extra: cause
  });
});
```

### 6.4 Console Output Control (`setIsConsole`)
Control automatic console logging (supports boolean or filter callback):
```typescript
ErrorCenter.setIsConsole(false); // Disable console logging completely
ErrorCenter.setIsConsole((cause) => cause.group !== 'analytics'); // Conditional filter
```

### 6.5 Subscriber Isolation & Cleanup
- A group's specific handlers take precedence over the `undefined` fallback handler (the fallback runs only when no handler is registered for `cause.group`).
- Errors thrown inside a subscriber are isolated (`subscriberFailed` is logged to console without redispatching).
- Unregister listeners with `removeHandler(group?, handler?)`, `removeCallback(callback)`, `remove(code, group?)`, or `reset()`.
