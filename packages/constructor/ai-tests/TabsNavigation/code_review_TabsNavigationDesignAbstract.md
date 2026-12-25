# Код-ревью: `TabsNavigationDesignAbstract.tsx`

**Путь:** `packages/constructor/src/constructors/TabsNavigation/TabsNavigationDesignAbstract.tsx`  
**Дата:** 2026-12-25  
**Статус:** Fast Track (0 `P0`, 0 `P1`)

---

## 1. Executive Summary & Quality Score

**Итоговая оценка:** **A — 100/100** *(после исправления: 98 -> 100)*

`TabsNavigationDesignAbstract` связывает оркестратор `TabsNavigation` с `HorizontalScrollInclude` и рендерингом вкладок (`renderItem`, `renderList`), применяет `mergeProps`, пробрасывает уникальные `id`, `key: item.index`, `tag` и обработчики клика, а при наличии слотов `#leading` или `#trailing` выносит их за пределы внутреннего `<div role="tablist">`, перенося `this.item.binds` и `aria-*` атрибуты на `tablist` и сохраняя не-ARIA корневые атрибуты на `HorizontalScroll`.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | 10/10 | База для `TabsNavigationDesign` и `SegmentControlDesign`, DI через `ItemConstructor` |
| Dependencies & Usages | 10/10 | Использует `forOwn`, `HorizontalScrollComponentInclude`, `TabItemPropsBasic` |
| Modernity vs Legacy | 10/10 | `mergeProps`, `readonly` стрелочные методы `renderItem`/`renderList` выше `protected` методов |
| Component / Class / Hook Design | 10/10 | Изоляция `#leading` и `#trailing` снаружи `role="tablist"`, сохранена совместимость без слотов |
| Security | 10/10 | Нет `v-html`/`innerHTML`; `forOwn` безопасно разделяет `getAttrs()` |
| Accessibility & ARIA | 10/10 | В `tablist` попадают только `role="tab"`; `aria-label`/`aria-labelledby` переносятся на `role="tablist"` (`0` `aria-required-children`, `0` `aria-prohibited-attr`) |
| SSR & Isomorphism | 10/10 | Подтверждено `TabsNavigation.ssr.test.ts` (3/3) |
| Memory Safety | 10/10 | Нет локальных слушателей/таймеров |
| Bugs & Edge Cases | 10/10 | Обрабатывает пустые списки, `Record`-карты, кастомный `tag` и слотовые кнопки в LTR/RTL |
| Unit Tests | 10/10 | `TabsNavigationDesign.test.ts` (3/3), `TabsNavigation.test.ts` (5/5), `TabsNavigation.ssr.test.ts` (3/3) проходят |
| Project Rules | 10/10 | Двуязычный TSDoc EN/RU, нет `any`, нет сокращений, строгий порядок членов класса |

---

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`TabsNavigationDesignAbstract.tsx`, `TabsNavigation/style.scss`, `SegmentControl/style.scss`, `D1TabsNavigation/styleToken.scss`:** при наличии слотов `#leading` / `#trailing` вкладки оборачиваются во внутренний `<div key="tablist" role="tablist">`, туда переносятся `this.item.binds` и `aria-*` из `getAttrs()` (через `hasSideSlots()` и `getSplitAttrs()`), а кнопки/контент слотов остаются на корне `HorizontalScroll` снаружи `tablist`. Добавлены стили сетки/фокуса для `& > [role="tablist"]` (включая `align-self: center` в `SegmentControl` и `:focus-visible` `4px` outline в `D1TabsNavigation`), обновлены и расширены тесты в `TabsNavigationDesign.test.ts`, `TabsNavigation.test.ts` и `TabsNavigation.ssr.test.ts`.

---

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Открытых дефектов (`P0`–`P3`) не обнаружено.
