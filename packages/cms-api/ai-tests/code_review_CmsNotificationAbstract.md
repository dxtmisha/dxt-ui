# Код-ревью: `CmsNotificationAbstract`

## 1. Итоговое резюме и оценка качества

- **Файл**: `packages/cms-api/src/classes/abstract/CmsNotificationAbstract.ts`
- **Оценка**: **84/100 (B) → 97/100 (A)** (исправлены `P1` и `P2` на месте; `0` неразрешённых `P0`/`P1`).
- **Статус**: Fast Track завершён.

| Категория | Статус | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чистое расширение `CmsProviderAbstract`, единый контракт `send` / `toInitOptions` |
| Dependencies & Usages | A | Использует только `@dxtmisha/functional-basic`, `CmsProviderAbstract`, `CmsVerification` |
| Modernity vs Legacy | A | Строгий TypeScript, `Set`, без `any` |
| Class Design | A | Порядок `protected`-методов приведён к алфавитному стандарту пакета |
| Security | A (после фикса) | Защита от CR/LF/NUL в `normalizeOptionalSender` и очистка `metadata` через `CmsVerification.normalizeMetadata` |
| Accessibility & ARIA | N/A | Серверный абстрактный класс |
| SSR & Isomorphism | A | Нет обращения к браузерным API и глобальному пользовательскому состоянию |
| Memory Safety | A | Нет таймеров, слушателей и неограниченных кэшей |
| Bugs & Edge Cases | A (после фикса) | Обработан `null` в `normalizeRecipients`, пробельные `id`/`provider` в `normalizeResult` |
| Unit Tests | A | Покрыто `CmsNotificationAbstract.test.ts`, `CmsEmail.test.ts`, `CmsSms.test.ts` (17/17) |
| Project Rules | A | `ErrorCenterThrow`, двуязычный JSDoc, строгий порядок методов |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

1. **`P1` (Security) — `CmsNotificationAbstract.ts` (`hasControlCharacters`, `normalizeOptionalSender`)**:
   - **Причина**: значения `from` / `defaultFrom` (особенно в SMS Sender ID) пропускали внутренние управляющие символы `\r`, `\n`, `\0`.
   - **Изменение**: добавлены `REGEXP_CONTROL_CHARS = /[\r\n\0]/`, helper `hasControlCharacters()` и проверка в `normalizeOptionalSender()` (выброс `invalidRecipient` при `isError = true` или возврат `undefined` при `isError = false` для корректного выброса `config` в `resolveDefaultFrom`).
   - **Проверка**: `CmsSms.test.ts` (`throws cms-sms:invalidRecipient on invalid phone number or sender control chars`) — passed.

2. **`P2` (Performance) — `CmsNotificationAbstract.ts` (`normalizeRecipients`)**:
   - **Причина**: дедупликация через `normalized.includes(value)` имела сложность `O(n²)`.
   - **Изменение**: заменена на `Set<string>` (`O(n)`).
   - **Проверка**: все тесты дедупликации в `CmsEmail.test.ts` и `CmsSms.test.ts` — passed.

3. **`P2` (Boundary Hygiene) — `CmsNotificationAbstract.ts` (`normalizeRecipients`, `normalizeResult`)**:
   - **Причина**: `null` для необязательных `cc`/`bcc` попадал в `toArray(null)` и вызывал ошибку; пробельные строки в `result.id` / `result.provider` проходили проверку `length > 0`.
   - **Изменение**: `recipients === undefined || recipients === null` возвращает `[]` при `required = false`; `result.id` и `result.provider` нормализуются через `CmsVerification.normalizeOptionalText()`.
   - **Проверка**: `CmsEmail.test.ts` (`drops whitespace-only result id/provider and treats null cc/bcc as omitted`) — passed.

4. **`P2` (Ordering & JSDoc) — `CmsNotificationAbstract.ts`**:
   - **Причина**: неалфавитный порядок `protected`-методов; удалён неиспользуемый импорт `isString`; имя параметра `_isError` заменено на `isError`.
   - **Изменение**: `protected`-методы отсортированы строго по алфавиту (`hasControlCharacters` → `sendRaw`).
   - **Проверка**: `eslint` и `vue-tsc --noEmit` — 0 ошибок.

## 3. Подробные находки и баги (`P0`–`P3`)

- **`P3` (Исправлено) — Повторная нормализация при связке через `toInitOptions()`**:
  - Для всех 4 фасадов (`CmsEmail`, `CmsSms`, `CmsFile`, `CmsStorage`) и `initCms()` добавлена прямая передача экземпляров провайдеров (распознаются через `CmsProviderAbstract.isProvider()`): при передаче провайдера фасад делегирует вызов напрямую без повторного прохода валидации и нормализации. Обратная совместимость с коллбеками и `toInitOptions()` сохранена.
- Неразрешённых `P0`/`P1` находок нет.
