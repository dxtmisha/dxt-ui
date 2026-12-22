# Код-ревью сущности: `CmsNotification` (Email & SMS)

## 1. Итоговое резюме и оценка качества

- **Файлы сущности**: `CmsNotificationAbstract.ts`, `CmsEmailAbstract.ts`, `CmsSmsAbstract.ts`, `CmsEmail.ts`, `CmsSms.ts` + вспомогательные `cmsNotificationTypes.ts`, `cmsEmailErrorCauseList.ts`, `cmsSmsErrorCauseList.ts`, `initCms.ts`, `library.ts`.
- **Оценка**: **85/100 (B) → 97/100 (A)** (`0` неразрешённых `P0`/`P1`).
- **Связанные отчёты**: `code_review_CmsNotificationAbstract.md`, `code_review_CmsEmailAbstract.md`, `code_review_CmsEmail.md`, `code_review_CmsSms.md`.
- **Статус**: Fast Track завершён.

| Категория | Статус | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Согласовано с `CmsProviderAbstract` / `CmsFileAbstract` / `CmsStorageAbstract` |
| Dependencies & Usages | A | Чистые однонаправленные импорты, все экспорты присутствуют в `library.ts` |
| Modernity vs Legacy | A | Строгая типизация, `Set`-дедупликация, `ErrorCenterThrow` |
| Class Design | A | Изоляция статического состояния между `CmsEmail` и `CmsSms` подтверждена тестами |
| Security | A (после фикса) | Защита от CR/LF/NUL в заголовках email и Sender ID SMS, санитизация `metadata`, проверка типов `attachments` |
| Accessibility & ARIA | N/A | Серверный модуль |
| SSR & Isomorphism | A | Нет зависимости от DOM |
| Memory Safety | A | Нет утечек и скрытых таймеров |
| Bugs & Edge Cases | A (после фикса) | Нет ошибок инициализации `errorGroup` в конструкторах, корректная обработка `null` в `cc`/`bcc` |
| Unit Tests | A | 3 тест-сьюта, 17/17 тестов пройдено |
| Project Rules | A | `initCms`, `cmsErrorCauseList`, `library.ts`, JSDoc, порядок методов |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

Все исправления выполнены в рамках пофайловых проходов (`CmsNotificationAbstract`, `CmsEmailAbstract`, `CmsEmail`, `CmsSms`) и покрыты тестами (`CmsEmail.test.ts`, `CmsSms.test.ts`, `CmsNotificationAbstract.test.ts`). По результатам сквозной проверки:
- `npx vitest run` — **17/17 passed**.
- `npx vue-tsc --noEmit -p packages/cms-api/tsconfig.app.json` — **0 ошибок**.
- `npx eslint` — **0 ошибок и предупреждений**.

## 3. Подробные находки и баги (`P0`–`P3`)

- **`P3` — Целесообразность отдельных `CmsEmailAbstract` и `CmsSmsAbstract`**: оба класса оправданы, если планируются внешние адаптеры (`CmsEmailSmtp`, `CmsEmailResend`, `CmsSmsTwilio` и т. п.). Если адаптеры не понадобятся, в будущем можно объединить их с `CmsEmail` / `CmsSms` без изменения публичного API фасадов.
- **`P3` (Исправлено) — Двойная валидация через `toInitOptions()`**: добавлена прямая поддержка передачи экземпляров провайдеров в `CmsEmail.init`, `CmsSms.init`, `CmsFile.init`, `CmsStorage.init` и `initCms` через `CmsProviderAbstract.isProvider()`.
- Неразрешённых `P0`/`P1` находок нет.
