# Код-ревью: `CmsEmailAbstract`

## 1. Итоговое резюме и оценка качества

- **Файл**: `packages/cms-api/src/classes/abstract/CmsEmailAbstract.ts`
- **Оценка**: **82/100 (B) → 98/100 (A)** (закрыта `P1`-уязвимость инъекции заголовков и усилена проверка вложений; `0` неразрешённых `P0`/`P1`).
- **Статус**: Fast Track завершён.

| Категория | Статус | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Лаконично расширяет `CmsNotificationAbstract` email-валидацией |
| Dependencies & Usages | A | Повторно использует `CmsVerification.normalizeEmail` и `normalizeOptionalText` |
| Modernity vs Legacy | A | Строгий TS без `any` |
| Class Design | A | Методы отсортированы строго по алфавиту |
| Security | A (после фикса) | Заблокированы CR/LF/NUL в `subject`, `filename`, `contentType` |
| Accessibility & ARIA | N/A | Серверный абстрактный класс |
| SSR & Isomorphism | A | Чистая изоморфная логика |
| Memory Safety | A | Нет долгоживущих ресурсов |
| Bugs & Edge Cases | A (после фикса) | Проверка типа `attachment.content` (`string`, `ArrayBufferView`, `ArrayBuffer`) |
| Unit Tests | A | Покрыто `CmsEmail.test.ts` (8/8) |
| Project Rules | A | Полный двуязычный JSDoc (включая `@param isError`) |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

1. **`P1` (Security — SMTP/MIME Header Injection) — `CmsEmailAbstract.ts` (`normalizeMessage`, `normalizeAttachments`)**:
   - **Причина**: `subject`, `attachment.filename` и `attachment.contentType` проходили только `.trim()`, пропуская внутренние `\r`, `\n`, `\0` (риск инъекции `Bcc:`, `Content-Type:` и разрушения MIME-границ в SMTP-адаптерах).
   - **Изменение**: добавлены проверки `this.hasControlCharacters(...)` с выбросом `cms-email:invalidMessage`.
   - **Проверка**: `CmsEmail.test.ts` — passed.

2. **`P2` (Validation) — `CmsEmailAbstract.ts` (`normalizeAttachments`)**:
   - **Причина**: проверка `item.content === undefined || item.content === null` пропускала числа и произвольные объекты при `as unknown`.
   - **Изменение**: заменена на проверку `!isString(item.content) && !ArrayBuffer.isView(item.content) && !(item.content instanceof ArrayBuffer)` (корректно принимает `string`, `Uint8Array`, `Buffer`, `ArrayBuffer`).
   - **Проверка**: `CmsEmail.test.ts` — passed.

3. **`P2` (JSDoc) — `CmsEmailAbstract.ts` (`normalizeOptionalSender`)**:
   - **Причина**: отсутствовал тег `@param isError`.
   - **Изменение**: добавлен двуязычный `@param isError`.
   - **Проверка**: `eslint` и `vue-tsc --noEmit` — 0 ошибок.

## 3. Подробные находки и баги (`P0`–`P3`)

- **`P3` — Нет встроенных адаптеров (SMTP / Resend / SES)**: класс подготовлен как точка расширения по аналогии с `CmsFileAbstract` / `CmsStorageAbstract`. Пока используется только внутренний `CmsEmailFacadeProvider`.
- Неразрешённых `P0`/`P1` находок нет.
