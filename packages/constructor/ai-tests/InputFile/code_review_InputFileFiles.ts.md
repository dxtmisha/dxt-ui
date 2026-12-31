# Code Review: `InputFileFiles.ts`

- **Файл:** `src/constructors/InputFile/InputFileFiles.ts`

## 1. Executive Summary & Quality Score

**Оценка: A (97) → A (99).** Работа со списком без изменения исходного массива.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Вся логика списка в одном месте |
| Dependencies & Usages | A | Зависит только от `FieldValueInclude` и типов |
| Modernity vs Legacy | A | `Set` для поиска по id, неизменяемые операции |
| Component / Class / Hook Design | A | Публичные методы возвращают новые списки или `undefined` |
| Security | A | Имена файлов не интерпретируются |
| Accessibility & ARIA | N/A | Разметки нет |
| SSR & Isomorphism | A | `Date.now` вызывается только при выборе файла на клиенте |
| Memory Safety | A | Ссылки на файлы живут вместе со значением |
| Bugs & Edge Cases | A | Лимиты, одиночный режим, не-массив в значении |
| Unit Tests | A | `InputFileFiles.test.ts` |
| Project Rules | A | Двуязычный JSDoc, порядок членов |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

### F1 · `InputFileFiles.ts` · P2 · Project Rules — порядок членов

Переставлено: `list`, `isImage`, `hasFiles`, `getByItems`, `getIndex`, `setCrop`, `add`, `remove`, затем защищённые. `getIndex` стал публичным — он нужен для фокуса.

Проверки после правок (2026-12-31): vitest `src/constructors/InputFile*` — 28 файлов, 276/276 (из них InputFile — 83); `vue-tsc --noEmit` — 0 ошибок; `eslint` папки InputFile — 0 замечаний; `vite build` — успешно.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

### P3 · `InputFileFiles.ts:135-149` — одинаковые файлы не объединяются

Повторный выбор того же файла добавит второй элемент. Это осознанно: по имени и размеру нельзя надёжно считать файлы одинаковыми. Если нужна дедупликация, это новое требование.
