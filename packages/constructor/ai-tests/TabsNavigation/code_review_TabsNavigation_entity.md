# Код-ревью сущности: `TabsNavigation`

**Директория:** `packages/constructor/src/constructors/TabsNavigation/`  
**Входящие файлы с логикой (10):** `TabsNavigation.ts`, `TabsNavigationControl.ts`, `TabsNavigationDesign.tsx`, `TabsNavigationDesignAbstract.tsx`, `TabsNavigationFocus.ts`, `TabsNavigationIds.ts`, `TabsNavigationInclude.ts`, `TabsNavigationIndicator.ts`, `TabsNavigationSelected.ts`, `TabsNavigationSize.ts`  
**Вспомогательные файлы:** `index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`  
**Связанные файлы:** `packages/d1/src/components/Ui/TabsNavigation/{D1TabsNavigation.vue,props.ts,properties.json,styleToken.scss}`, `packages/constructor/src/constructors/SegmentControl/style.scss`, `packages/constructor/src/constructors/TabItem/style.scss`  
**Индивидуальные отчёты:** [`code_review_TabsNavigation.md`](./code_review_TabsNavigation.md), [`code_review_TabsNavigationControl.md`](./code_review_TabsNavigationControl.md), [`code_review_TabsNavigationDesign.md`](./code_review_TabsNavigationDesign.md), [`code_review_TabsNavigationDesignAbstract.md`](./code_review_TabsNavigationDesignAbstract.md), [`code_review_TabsNavigationFocus.md`](./code_review_TabsNavigationFocus.md), [`code_review_TabsNavigationIds.md`](./code_review_TabsNavigationIds.md), [`code_review_TabsNavigationInclude.md`](./code_review_TabsNavigationInclude.md), [`code_review_TabsNavigationIndicator.md`](./code_review_TabsNavigationIndicator.md), [`code_review_TabsNavigationSelected.md`](./code_review_TabsNavigationSelected.md), [`code_review_TabsNavigationSize.md`](./code_review_TabsNavigationSize.md)  
**Дата:** 2026-12-25  
**Статус:** Fast Track (0 `P0`, 0 `P1`)

---

## 1. Executive Summary & Quality Score

**Итоговая оценка сущности `TabsNavigation`:** **A — 100/100** *(после исправления: 96 -> 100)*

`TabsNavigation` — один из наиболее продуманных конструкторов библиотеки: 10 одноцелевых подклассов, ленивая инициализация `TabsNavigationControl` по фокусу и `TabsNavigationSize` по `divider`, синхронный/анимированный индикатор (`item` / `actualItem`), полная WAI-ARIA навигация (`tablist` + `aria-activedescendant` + RTL + изоляция слотов `#leading`/`#trailing` вне `role="tablist"`) и образцовое покрытие тестами (`11/11` файлов, `64/64` тестов `TabsNavigation` и `28/28` файлов / `177/177` тестов с `Tabs`, `TabItem`, `SegmentControl` и `SegmentControlItem`; `eslint`: `0` ошибок). Конструктор переиспользуется в `Tabs` и `SegmentControl`.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | 10/10 | Эталонная модульная архитектура; `TabsNavigationDesignAbstract` и `TabsNavigationInclude` переиспользуются в `SegmentControl` и `Tabs` |
| Dependencies & Usages | 10/10 | 1 runtime-зависимость (`HorizontalScroll`), 1 type-only (`TabItem`); циклических связей нет |
| Modernity vs Legacy | 10/10 | `DesignLogicAbstract`, `DesignLifecycleDelayAbstract`, ленивые геттеры, `mergeProps` |
| Component / Class / Hook Design | 10/10 | Согласованность `props.ts`, `types.ts`, `basicTypes.ts`, `D1TabsNavigation.vue`, `properties.json` |
| Security | 10/10 | Фильтрация `FORBIDDEN_KEYS` в `TabsNavigationIds`, `escapeAttributeValue` в `Focus` и `Indicator`, безопасный рендер |
| Accessibility & ARIA | 10/10 | WAI-ARIA `tablist` в LTR/RTL без ошибок (`aria-required-children: 0`, `aria-prohibited-attr: 0`, `label-content-name-mismatch: 0`, `button-name: 0` в Light/Dark `axe-core` и для `TabsNavigation`, и для `SegmentControl`); `:focus-visible` outline (`4px solid`) на слотированном `tablist` |
| SSR & Isomorphism | 10/10 | Все 3 SSR-теста проходят, DOM-логика строго за `onMounted` / `isDomRuntime()` |
| Memory Safety | 10/10 | Корректная очистка `keydown`, `resize`, `rAF` и таймеров |
| Bugs & Edge Cases | 10/10 | Отлично работают `0`, кавычки, `Record`, пустые списки, прерывание анимации и начальный `scrollLeft` в LTR/RTL |
| Unit Tests | 10/10 | `11/11` файлов, `64/64` тестов (unit, design, integration, SSR) |
| Project Rules | 10/10 | Полное соответствие `AGENTS.md`, `ai-prompt.md` и `ai-memory.md` |

---

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`TabsNavigationIndicator.ts:116-176`:** в `getInitialScrollLeft(element)` учтён как `isRtl(element)`, так и inline-start `bleed`-отступ из `getComputedStyle(element)` (`item.offsetLeft + item.offsetWidth + paddingRight - element.clientWidth` для RTL, `item.offsetLeft - paddingLeft` для LTR); добавлены тесты LTR/RTL `bleed` в `TabsNavigationIndicator.test.ts` (`8/8`).
- **`TabsNavigationControl.ts:2, 43-56`:** удалён неиспользуемый геттер `binds` (и импорт `ConstrBind`), обновлён `TabsNavigationControl.test.ts`.
- **`TabsNavigationDesignAbstract.tsx`, `TabsNavigation/style.scss`, `SegmentControl/style.scss`, `D1TabsNavigation/styleToken.scss`:** слоты `#leading` и `#trailing` вынесены наружу внутреннего `<div role="tablist">`, `aria-*` и `this.item.binds` переносятся на `role="tablist"` при наличии боковых слотов (`hasSideSlots()` / `getSplitAttrs()`), добавлены стили `& > [role="tablist"]` и `:focus-visible`, обновлены и дополнены тесты в `TabsNavigationDesign.test.ts`, `TabsNavigation.test.ts` и `TabsNavigation.ssr.test.ts` (`64/64` `TabsNavigation`, `177/177` в связке с `Tabs`, `TabItem`, `SegmentControl`, `SegmentControlItem`).

---

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Внутри `TabsNavigation` открытых дефектов не осталось.

- **Смежные замечания других сущностей (подтверждено `axe-core` в [`test-report.md`](./test-report.md)):**
  - `label-content-name-mismatch` (`TabItem` + `badge`): **исправлено** в `TabItem.ts` (`aria-labelledby` объединяет `labelId` и детерминированный `badgeId`) и `TabItemDesign.tsx` (пробельный текстовый узел между `label` и `badge` в flex-контейнере) — `0` нарушений на `D1TabsNavigation` и `D1SegmentControl`.
  - `button-name` (`DemoTabsNavigationPage.vue`): **исправлено** добавлением `aria-label` для `empty` и `whitespace` в `boundaryTabs` (`0` нарушений). Остаётся лишь внешнее `document-title` на `<html>` в `packages/demo/index.html`.
