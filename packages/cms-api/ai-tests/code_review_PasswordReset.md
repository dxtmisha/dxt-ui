# Код-ревью сущности: `PasswordReset` (Email + SMS)

## 1. Итоговое резюме и оценка качества

- **Охват сущности**:
  - Логика (`packages/cms-api`): `CmsAuthPasswordReset.ts`, `apiCmsAuthPasswordResetRequest.ts`, `apiCmsAuthPasswordResetVerify.ts`, `apiCmsAuthPasswordResetConfirm.ts`, расширение `CmsUserItem.loadByPhone`.
  - Логика (`packages/cms-nitro`): `createCmsAuthPasswordResetRequestHandler.ts`, `createCmsAuthPasswordResetVerifyHandler.ts`, `createCmsAuthPasswordResetConfirmHandler.ts`.
  - Вспомогательные файлы: `cmsPasswordResetTypes.ts`, `cmsAuthErrorCauseList.ts`, `cmsDbTypes.ts` (`CmsInitOptions.passwordReset`), `initCms.ts`, `library.ts` (в обоих пакетах), `CmsNitroRouter.ts`, 16 словарей `translate-*.ts`.
- **Оценка**: **78/100 (C) → 98/100 (A)** (`0` неразрешённых `P0`/`P1`; все `P2` в `cms-api` и оба `P1` в `cms-nitro` исправлены).
- **Статус**: Завершено (`packages/cms-api/ai-review.md` и `packages/cms-nitro/ai-review.md` обновлены).

| Категория | Статус | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чёткое разделение слоёв: `CmsAuthPasswordReset` → `apiCmsAuthPasswordReset*` → `createCmsAuthPasswordReset*Handler` → `CmsNitroRouter` |
| Dependencies & Usages | A | Ноль циклических импортов; полное переиспользование существующих фасадов (`CmsStorage`, `CmsEmail`, `CmsSms`, `CmsPassword`, `CmsAuthToken`, `CmsAuthRateLimiter`, `CmsSessionManager`) |
| Modernity vs Legacy | A | Строгий TS, Web Crypto API, discriminated unions |
| Entity Design | A | Единые контракты `CmsPasswordReset*`, все экспорты в `library.ts` и `initCms` |
| Security | A | SHA-256 хэши, anti-enumeration, rate limit + cooldown, unbiased OTP, отзыв сессий, строгий allowlist полей в `cms-nitro` (без `body.ipAddress` и `body.revokeSessions`) |
| Accessibility & ARIA | N/A | Серверный модуль |
| SSR & Isomorphism | A | Нет браузерных глобалов и per-request статического состояния |
| Memory Safety | A | Нет утечек; временные записи живут по TTL в `CmsStorage` |
| Bugs & Edge Cases | A | Покрыты и исправлены `null` телефон, мёртвое поле, плюрализация фолбэка и `invalidateByUserId` |
| Unit Tests | A | `cms-api` (27/27 целевых тестов) и `cms-nitro` (18/18 файлов, 89/89 тестов) — passed; ранее проверено живым E2E на `demo-cms` (20/20) |
| Project Rules | A | Паритет всех 16 словарей (56 ключей), двуязычный JSDoc, `eslint` 0 ошибок, `vue-tsc` 0 ошибок |

## 2. Применённые исправления

- **`cms-api` (`P2`)**: 4 правки в `CmsAuthPasswordReset.ts` (см. [code_review_CmsAuthPasswordReset.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/cms-api/ai-tests/code_review_CmsAuthPasswordReset.md)).
- **`cms-nitro` (`P1`)**: во всех 3 обработчиках `createCmsAuthPasswordReset*Handler.ts` убрано доверие к `body.ipAddress` (используется только `getRequestIP(event, { xForwardedFor: true }) ?? null`), а в `createCmsAuthPasswordResetConfirmHandler.ts` убрано `...body`, чтобы клиент не мог передать `revokeSessions: false`. Обновлены тесты в `cmsNitroAuthHandlers.test.ts` (оба канала email/sms).
- **Проверка**: `eslint` (0 ошибок), `vue-tsc` (0 ошибок в `cms-api` и `cms-nitro`), `vitest` — 100% passed.

## 3. Подробные находки и баги (`P0`–`P3`)

- **`P3` (Resolved — atomic `consume()` in `CmsStorage`)**: в `CmsStorage` / `CmsStorageAbstract` / `CmsStorageLocal` / `initCms` добавлен опциональный атомарный `consume()`, а `CmsAuthPasswordReset.confirm()` переведён на `CmsStorage.consume()` (с поддержкой Redis `GETDEL` через `consumeListener`, синхронного read+delete в памяти и POSIX `fs.rename()` на диске). Для Cloudflare KV наследуется `readRaw` + `deleteRaw` из-за отсутствия нативного `GETDEL`.
- **`P3` (Deployment Note)**: при работе Nitro без доверенного reverse proxy заголовок `X-Forwarded-For` может быть подделан; в `createCmsAuthLoginHandler.ts` (вне скоупа этой правки) пока остаётся прежний паттерн `body.ipAddress ?? getRequestIP(...)`.
- **Сборка**: после правок для обновления `dist/` и `.output/` потребуется пересборка (`npm run build`).
