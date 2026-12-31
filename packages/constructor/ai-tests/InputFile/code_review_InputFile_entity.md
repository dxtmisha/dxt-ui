# Code Review: сущность `InputFile`

- **Файл:** `src/constructors/InputFile/`

## 1. Executive Summary & Quality Score

**Оценка: C (74) → A (97).** Прежний отчёт описывал пустую заглушку; компонент теперь реализован.

Поток данных: `Dropzone` → `InputFileEvent.onAdd` → `InputFileFiles.add` → `FieldEventInclude.onValue` → `v-model` → `InputFileList` → `InputFileItem` → `onDelete` / `onRetry` / `onCrop` → `InputFileEvent`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Оркестратор, действия, список, отрисовка и валидация разделены |
| Dependencies & Usages | A | Собран из существующих конструкторов; циклов импорта нет |
| Modernity vs Legacy | A | Vue 3, `mergeProps`, `nextTick` |
| Component / Class / Hook Design | A | `D1InputFile` подключает `fieldLabel`, `fieldMessage`, `inputFileDropzone`, `inputFileItem` |
| Security | A | Нативный input без `name` |
| Accessibility & ARIA | A | Группа, подписи, фокус; у списка нет имени (P3) |
| SSR & Isomorphism | A | SSR-тесты с двумя независимыми рендерами |
| Memory Safety | A | Нет слушателей, таймеров и object URL в конструкторе |
| Bugs & Edge Cases | A | Три замечания P3 |
| Unit Tests | A | 8 тестовых файлов, 83 теста |
| Project Rules | A | `properties.json`, метки System label, двуязычный JSDoc |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

| Что | Где | Уровень |
| --- | --- | --- |
| Фокус после удаления и повтора | `InputFile.ts`, `InputFileEvent.ts`, `InputFileList.ts` | P1 |
| Нативный input без `name` | `InputFile.ts` | P1 |
| Новый пустой список при `clear` | `InputFile.ts` | P2 |
| Индекс до события `retry` | `InputFileEvent.ts` | P2 |
| Порядок членов, JSDoc | все файлы | P2 |

Подробности — в отчётах по файлам.

Проверки после правок (2026-12-31): vitest `src/constructors/InputFile*` — 28 файлов, 276/276 (из них InputFile — 83); `vue-tsc --noEmit` — 0 ошибок; `eslint` папки InputFile — 0 замечаний; `vite build` — успешно.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

### Вспомогательные файлы

- `props.ts` — `multiple: true`, `confirmDelete: true`, `appearance: 'list'`; `minlength` исключён из пропсов.
- `types.ts`, `basicTypes.ts` — события `add`, `reject`, `delete`, `retry`, `crop`; значение — массив `InputFileValueItem`.
- `properties.json`, `style.scss` — только структура и раскладка; визуальные значения задаются в `D1InputFile`.
- `index.ts` — экспортирует все классы и типы; `./InputFile` есть в `exports` пакета.

### Открытые замечания

- **P3** — `reject` может прийти дважды за один выбор (`InputFile.ts`).
- **P3** — повторно выбранный файл добавляется ещё раз (`InputFileFiles.ts`).
- **P3** — у `role="list"` нет доступного имени (`InputFileDesign.tsx`).

### Вне сущности, не проверено

- У `InputImage` нативный input может так же отправлять неактуальные файлы по `name`.
- Подпись «0 byte» у файла без размера — поведение `InputFileItem`.
