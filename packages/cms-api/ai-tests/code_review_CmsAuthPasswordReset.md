# Код-ревью: `CmsAuthPasswordReset`

## 1. Итоговое резюме и оценка качества

- **Файл**: `packages/cms-api/src/classes/auth/CmsAuthPasswordReset.ts`
- **Оценка**: **90/100 (A) → 98/100 (A)** (устранены 4 `P2` дефекта: неверный код ошибки при `null`/`undefined` телефоне, мёртвое поле `now`, суженная типизация `channel` в `invalidateByUserId`, несогласованная локаль плюрализации при английском фолбэке; `0` неразрешённых `P0`/`P1`).
- **Статус**: Fast Track завершён.

| Категория | Статус | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Переиспользует `CmsStorage`, `CmsAuthToken`, `CmsAuthRateLimiter`, `CmsEmail`, `CmsSms`, `CmsPassword`, `CmsVerification`, `CmsUserItem`, `CmsSessionManager` |
| Dependencies & Usages | A | Нет циклических импортов; используется в `apiCmsAuthPasswordReset*` и `initCms` |
| Modernity vs Legacy | A | Строгий TS без `any`, Web Crypto API (`getRandomValues`, `subtle.digest`), `URL` API |
| Class Design | A | Порядок членов и префиксов (`is*` → `get*` → `reset*` → алфавит) соблюдён; `invalidateByUserId` расширен до `CmsPasswordResetChannelInput` |
| Security | A | В `CmsStorage` пишутся только SHA-256 хэши; защита от перебора аккаунтов (anti-enumeration), выравнивание тайминга, unbiased rejection sampling (`byte < 250`) для SMS OTP, `http:`/`https:` для `resetUrl`, экранирование HTML, очистка темы от `\r\n\0`, проверка `isPrototypeKey`, отзыв всех сессий после сброса |
| Accessibility & ARIA | N/A | Серверный класс без UI |
| SSR & Isomorphism | A | Нет обращений к `window`/`document`, глобальна только статическая конфигурация (как у `CmsAuth`) |
| Memory Safety | A | Нет таймеров/подписок; `reset()` сбрасывает ссылку на `defaultRateLimiter` и очищает хранилище через `ErrorCenter` |
| Bugs & Edge Cases | A (после фиксов) | Исправлены код ошибки для `null`/`undefined` телефона, мёртвое поле `now` и локаль `GeoIntl.plural` для фолбэка |
| Unit Tests | A | Покрыто `CmsAuthPasswordReset.test.ts` (11/11), включая новые проверки `null` телефона и `invalidateByUserId(10, 'email')` |
| Project Rules | A | Двуязычный EN/RU JSDoc, нет `console.*`, нет дублирования `ErrorCenterError` |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

1. **`P2` (Bug / Error Accuracy) — `CmsAuthPasswordReset.ts` (`normalizeRequestIdentifier`)**:
   - **Причина**: при `channel: 'sms'` и `identifier: null` / `undefined` метод `CmsVerification.normalizePhone(identifier, true)` возвращает `null` без исключения, после чего код ошибочно выбрасывал `cms-auth:invalidResetChannel` вместо `cms-verification:invalidPhone`.
   - **Изменение**: добавлен импорт `CMS_VERIFICATION_ERROR_GROUP`; ошибка заменена на `{ group: CMS_VERIFICATION_ERROR_GROUP, code: 'invalidPhone', details: { phone: identifier } }`.
   - **Проверка**: добавлена проверка `identifier: null` в `CmsAuthPasswordReset.test.ts`, `eslint` / `vue-tsc` / `vitest` — passed.

2. **`P2` (Dead Code) — `CmsAuthPasswordReset.ts` (`CmsPasswordResetResolvedRecord`, `resolveVerifiedRecord`)**:
   - **Причина**: поле `now: number` записывалось в возвращаемый объект, но нигде не читалось.
   - **Изменение**: поле `now` удалено из интерфейса и `return`.
   - **Проверка**: `vue-tsc --noEmit`, `eslint`, `vitest` — passed.

3. **`P2` (Typing Ergonomics) — `CmsAuthPasswordReset.ts` (`invalidateByUserId`)**:
   - **Причина**: параметр `channel?: CmsPasswordResetChannel` был уже, чем у `request()` и `verify()`, и не позволял передавать строковые литералы `'email'` / `'sms'` без импорта enum.
   - **Изменение**: тип расширен до `channel?: CmsPasswordResetChannelInput` с валидацией через `this.normalizeChannel(channel)`.
   - **Проверка**: добавлен вызов `invalidateByUserId(10, 'email')` в `CmsAuthPasswordReset.test.ts`, `vitest` — passed.

4. **`P2` (Locale Consistency) — `CmsAuthPasswordReset.ts` (`formatDurationMinutes`)**:
   - **Причина**: при отсутствии загруженного словаря в `Translate` функция `resolveText` возвращает английский фолбэк `'minute|minutes'`, но в `GeoIntl` передавался `user.metadata.locale` (например, `'ru'` или `'ar'`), что смешивало английский шаблон с чужими правилами плюрализации.
   - **Изменение**: при использовании фолбэка в `new GeoIntl(...)` передаётся `'en'`.
   - **Проверка**: `eslint`, `vue-tsc --noEmit`, `vitest` — passed.

## 3. Подробные находки и баги (`P0`–`P3`)

- **`P3` (Resolved — atomic `consume()` in `CmsStorage`)**: реализован опциональный атомарный `consume()` в `CmsStorage` (синхронное read+delete в памяти, POSIX `fs.rename()` в `CmsStorageLocal`, поддержка `consumeListener`/`provider.consume` для Redis `GETDEL`, резервный `get`+`remove` для прочих адаптеров). `CmsAuthPasswordReset.confirm()` использует `CmsStorage.consume()` вместо `assertRecordStillActive()`, с восстановлением новой SMS-записи при конкурентном перевыпуске. Для Cloudflare KV (eventually consistent без нативного `GETDEL`) наследуется `readRaw` + `deleteRaw`.
- **`P3` (Minor Note — `resolveText` and lazy dictionaries)**: `Translate.getSync()` намеренно выбран, чтобы исключить фоновые HTTP-запросы к `/api/translate` на сервере; при использовании `@dxtmisha/cms-api/translate` словари необходимо предзагрузить в `Translate` либо задать кастомные `buildEmailMessage` / `buildSmsMessage`.
