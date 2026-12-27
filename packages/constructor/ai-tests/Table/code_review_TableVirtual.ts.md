# Code Review: `TableVirtual.ts`

- **Файл:** [TableVirtual.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableVirtual.ts)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-27, повторное ревью (ревизия `a449c7d51` + незакоммиченные изменения)
- **Статус:** `P1` по `rowspan` исправлен; файл занесён в `ai-review.md`
- **Повторное ревью:** файл перечитан целиком; новых замечаний нет.

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A — `100 / 100`** (до правки: C — `79`)
- Проверены пороги, наблюдатели, `onFlush`, переключение активности `10 ↔ 100` строк.
- Проверки повторного прогона: Vitest `src/constructors/Table/` — `18` файлов, `156/156` ✅ (вместе с наследниками по маске `src/constructors/Table` — `51` файл, `377/377` ✅); ESLint — `0` замечаний; `vue-tsc --noEmit -p tsconfig.app.json` — `0` ошибок; `vite build` — успешно.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Координатор с восемью помощниками через DI. |
| Dependencies & Usages | A | Соседи подключаются ленивыми геттерами; циклов в рантайме не обнаружено. |
| Modernity vs Legacy | A | Vue 3 / TS 5, без легаси-веток. |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён, двуязычный TSDoc. |
| Security | A | Нет `v-html`/`innerHTML`, динамических регулярных выражений и записи по внешним ключам. |
| Accessibility & ARIA | N/A | Разметку не формирует. |
| SSR & Isomorphism | A | DOM используется только в браузерных путях. |
| Memory Safety | A | `watch`, слушатели, кадр и inline-ширины снимаются в `onUnmounted`. |
| Bugs & Edge Cases | A | Группы `rowspan` учитываются окном и блоками; `is()` менять не пришлось. |
| Unit Tests | A | `TableVirtual.test.ts` 26; группы `rowspan` покрыты тестами `Groups`, `Window`, `Blocks`. |
| Project Rules | A | Без `any` и сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

Сам файл не менялся: `P1` закрыт выравниванием по группам в `TableVirtualWindow.ts` и `TableVirtualBlocks.ts`.

Правка меняет поведение, поэтому выполнена после согласия разработчика.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Открытых находок нет.

## Доработка по запросу разработчика

- Новый метод `updateColumns()` (вызывается из `update()` и `onFlush()`): если колонка расширилась и нет ожидающего якоря, видимая строка возвращается на место. Для `TableFlex` метод ничего не делает.
- Тест `should keep the visible row in place when a wider column reflows the rows` падает без восстановления якоря.
- В браузере: пока начало таблицы ниже верха экрана, страница при загрузке и смене данных сама не прокручивается (Chrome, Firefox).

Проверки после доработки: Vitest `src/constructors/Table/` — `18` файлов, `160/160` ✅ (по маске `src/constructors/Table` — `51` файл, `382/382` ✅); ESLint — `0` замечаний; `vue-tsc --noEmit -p tsconfig.app.json` — `0` ошибок; `vite build` — успешно.
