# Спецификация тестирования: `TabsNavigation` (`D1TabsNavigation`)

**Конструктор:** `packages/constructor/src/constructors/TabsNavigation`  
**UI-обёртка:** `packages/d1/src/components/Ui/TabsNavigation/D1TabsNavigation.vue`  
**Демо-страница:** `http://127.0.0.1:4173/component-tabs-navigation` (`packages/demo/src/pages/components/DemoTabsNavigationPage.vue`)  
**Язык отчёта:** русский  
**Дата:** 2026-12-25

---

## Матрица окружений

| Браузер / движок | Область проверки |
| --- | --- |
| Chromium (Chrome 159, Blink) | Полный прогон `VIS`, `INT`, `BND`, `RSP` (`1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`), `A11Y` (`axe-core` Light + Dark, клавиатурная навигация, `forced-colors`, `prefers-reduced-motion`), RTL, покадровый тест индикатора (`rAF`), `LOG` |
| Firefox (162, Gecko) | Ключевые сценарии `VIS` (Light + Dark), `INT`, `BND`, `RSP` (`1440×900`, `375×812`), `A11Y` (`axe-core` Light + Dark, клавиатура LTR/RTL), RTL, `LOG` |
| WebKit (27.2) | Ключевые сценарии `VIS` (Light + Dark), `INT`, `BND`, `RSP` (`1440×900`, `375×812`), `A11Y` (`axe-core` Light + Dark, клавиатура LTR/RTL), RTL, `LOG` |
| iOS Simulator (`xcrun simctl`) | Недоступен в текущем окружении |

---

## VIS — Визуальный рендеринг и соответствие дизайн-токенам

### [TC-VIS-001] Базовый рендеринг (`divider`, `disabled`, иконки, `badge`)
- Priority: P1
- Expected: Отображается разделитель `border-bottom-width: 1px`, активный индикатор выбранной вкладки, иконки, бейдж `4` и неактивное состояние `Disabled`.

### [TC-VIS-002] Тёмная тема (`Dark mode`) и скелетон (`D1Skeleton` + `isSkeleton`)
- Priority: P1
- Expected: Корректный контраст и цвета индикатора/текста в Dark mode; при `Skeleton: true` вкладки отображаются как прямоугольные плейсхолдеры.

### [TC-VIS-003] RTL (`dir="rtl"` с переключением `Direction: RTL` и SPA-перемонтированием на `1440×900` и `320×568`)
- Priority: P1
- Expected: Вкладки, бейджи, слоты `#leading`/`#trailing`, разделитель и индикатор корректно отображаются справа налево без горизонтального переполнения страницы; выбранные вкладки при монтировании переполненных списков видны в области контейнера.

---

## INT — Функциональное поведение, клавиатура и анимация

### [TC-INT-001] Выбор вкладок мышью, блокировка `disabled`, `Clear Selection`, `v-model:selected` и `v-model:model-selected`, `Divider`, `Long Labels`
- Priority: P1
- Expected: Клик выбирает активную вкладку, клик по `disabled` не меняет выбор, `Clear Selection` сбрасывает в `undefined`, `Divider` снимает `--divider`, `Long Labels` отображает 14 вкладок.

### [TC-INT-002] Кастомные ключи (`keyValue="id"`, `keyLabel="title"`, числовой `0`) и формат `Record`
- Priority: P1
- Expected: Числовой ключ `0` и ключи объекта `alpha`/`beta`/`gamma` выбираются и синхронизируются с `v-model`.

### [TC-INT-003] Горизонтальный скролл (`align: left/block`, `bleed`, `Jump to Section 10`)
- Priority: P1
- Expected: Переключаются режимы выравнивания/bleed и выбор переходит на `tab-10`.

### [TC-INT-004] Слоты `#leading` / `#trailing` (вне `role="tablist"`), `tag="span"` и `itemAttrs`
- Priority: P1
- Expected: Элементы рендерятся с тегом `<span>`, `data-custom-tab="yes"`; `#leading`/`#trailing` (`Prev`/`Next`) находятся снаружи `<div role="tablist">`, `aria-label` и `tabindex="0"` перенесены на `tablist`, `:focus-visible` рисует контур на `tablist`, кнопки `Prev`/`Next` и стрелки на сфокусированном `tablist` меняют выбор.

### [TC-INT-005] События (`click`, `clickLite`, `update:selected`) и `Expose.ids()`
- Priority: P1
- Expected: Фиксируются события, а `ids()` возвращает DOM ID, совпадающие с атрибутом `id` в DOM.

### [TC-INT-006] WAI-ARIA клавиатурная навигация (`Tab`, `ArrowRight`, `ArrowLeft`, `Home`, `End`, `Enter`, `Space`, `disabled`, изоляция слотов, `blur`, RTL)
- Priority: P1
- Expected: В LTR `ArrowRight`/`ArrowLeft`/`Home`/`End` перемещают `aria-activedescendant` и `.d1-tabItem--focus`; `Enter`/`Space` активируют вкладку, кроме `disabled`; уход фокуса сбрасывает `aria-activedescendant`; кнопки слота `#leading`/`#trailing` не перехватываются `tablist`; в RTL `ArrowLeft` двигает вперёд к следующей вкладке, а `ArrowRight` — назад.

### [TC-INT-007] Покадровая проверка анимации индикатора (`requestAnimationFrame`) и прерывание перехода
- Priority: P1
- Expected: Выставляются CSS-переменные перехода `--d1-item-sys-left`/`width`, при клике другой вкладки через `60` мс переход завершается на новой вкладке без залипших inline-стилей.

---

## BND — Граничные случаи и жизненный цикл

### [TC-BND-001] Граничные значения (`''`, `'   '`, `'0'`, `'quoted "val"'`, Unicode, XSS `<img src=x onerror=alert(1)>`, длинная строка) в контейнере `260px`, а также `[]` / `undefined`
- Priority: P1
- Expected: `'quoted "val"'` выбирается без поломки селектора; XSS рендерится как текст (`0` тегов `<img>`); пустой и `undefined` списки не вызывают ошибок.

### [TC-BND-002] Монтирование / размонтирование (`v-if`)
- Priority: P1
- Expected: Компонент удаляется и возвращается в DOM без ошибок.

---

## RSP — Адаптивность

### [TC-RSP-001] Reflow на `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`
- Priority: P1
- Expected: Отсутствие горизонтального переполнения страницы.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Семантика `tablist` и `axe-core` WCAG 2.2 AA (Light и Dark)
- Priority: P1
- Expected: `role="tablist"`, `aria-orientation="horizontal"`, `tabindex="0"`, `aria-labelledby`, отсутствие критических нарушений `axe-core`.

### [TC-A11Y-002] `forced-colors: active` и `prefers-reduced-motion: reduce`
- Priority: P2
- Expected: Чёткое выделение фокуса и активной вкладки системными цветами; при `prefers-reduced-motion: reduce` на индикаторе отключена длительность перехода (`transitionDuration: 0s`).

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Ошибки консоли, `pageerror` и сетевые сбои
- Priority: P1
- Expected: `0` ошибок консоли, `0` `pageerror`, `0` упавших запросов.
