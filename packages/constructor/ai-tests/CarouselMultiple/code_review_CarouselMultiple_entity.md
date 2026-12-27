# Код-ревью сущности: `CarouselMultiple`

## 1. Резюме и оценка качества

- **Директория:** [`packages/constructor/src/constructors/CarouselMultiple/`](../../../src/constructors/CarouselMultiple)
- **Файлы логики:** [`CarouselMultipleLayout.ts`](./code_review_CarouselMultipleLayout.md), [`CarouselMultipleInclude.ts`](./code_review_CarouselMultipleInclude.md), [`CarouselMultiple.ts`](./code_review_CarouselMultiple.md), [`CarouselMultipleDesign.tsx`](./code_review_CarouselMultipleDesign.md)
- **Вспомогательные файлы:** `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`
- **Оценка:** **93/100 → 100/100 (Grade A)**
- **Статус:** Fast Track (0 нерешённых `P0`/`P1`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Максимальное переиспользование `CarouselAbstract` и `CarouselDesignAbstract` без дублирования кода |
| Dependencies & Usages | A | Чистое дерево зависимостей без циклов: `CarouselMultiple → Carousel` (наследование) и `CarouselItem` / `CarouselPagination` |
| Modernity vs Legacy | A | Нативный CSS Grid + Scroll Snap (`grid-auto-columns` / `grid-auto-rows` + `max-content` для `itemAuto`) |
| Component / Class / Hook Design | A | Единый контракт пропсов, событий, слотов и `expose` с `Carousel` плюс `columns`, `itemWidth`, `gap`, `peek`, `step`, `itemAuto` |
| Security | A | Отсутствуют XSS-риски, небезопасный HTML и prototype pollution |
| Accessibility & ARIA | A | Наследуется полная WAI-ARIA модель (`region`, `carousel`, `tabindex="0"` на `#track`, `aria-live`, `aria-controls`, `hideUnselected`) |
| SSR & Isomorphism | A | Детерминированная генерация `--sys-columns`, `--sys-gap`, `--sys-peek`, `--peek` в Node без DOM |
| Memory Safety | A | `layout` подключён к `DesignLifecycleAbstract`, подписки очищаются при размонтировании |
| Bugs & Edge Cases | A | Исправлены реактивный клампинг при смене макета, отрицательные CSS-длины, нулевой строковый `peek`, `rem` в `itemWidth` и обратные кавычки в JSDoc |
| Unit Tests | A | Добавлены `CarouselMultipleLayout.test.ts` и `CarouselMultipleInclude.test.ts`, расширены интеграционный и SSR тесты |
| Project Rules | A | Полное соответствие `ai-prompt.md`, `ai-developer.md`, `ai-memory.md` |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

1. **`props.ts:46` и `basicTypes.ts:5-14` (`P2`, Codegen / TS1005):** удалены сырые обратные кавычки из JSDoc комментариев (`number`, `'page'`, `'overlap'`), чтобы генерация `wikiData.ts` в `dxt-ui` проходила без синтаксических ошибок.
2. **Логические файлы:** детали исправлений зафиксированы в [`code_review_CarouselMultipleLayout.md`](./code_review_CarouselMultipleLayout.md) и [`code_review_CarouselMultiple.md`](./code_review_CarouselMultiple.md).
3. **Проверка вспомогательных файлов:**
   - `index.ts`: канонические реэкспорты без алиасов.
   - `types.ts`: прямое наследование `CarouselComponents`, `CarouselEmits`, `CarouselExpose`, `CarouselSlots`; системный блок `// :classes [!]` корректен.
   - `properties.json`: минимальное расширение `"link|carousel": "{d.carousel}"`, `"peek": { "_type": "var" }`, `"~itemAuto": {}`.
   - `style.scss`: математика ширины/высоты слайдов в горизонтальном и вертикальном режимах, `--peek` (учёт `columns` промежутков вместо `columns - 1` для видимого края следующего слайда) и `--itemAuto` (`max-content`) математически корректна.

## 3. Подробные замечания (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` нет.
