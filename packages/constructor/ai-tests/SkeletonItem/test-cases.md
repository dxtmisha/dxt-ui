# Спецификация тестирования: `SkeletonItem` (`D1SkeletonItem`)

**Конструктор:** `packages/constructor/src/constructors/SkeletonItem`  
**UI-обёртка:** `packages/d1/src/components/Ui/SkeletonItem/D1SkeletonItem.vue`  
**Демо-страница:** `http://127.0.0.1:4173/component-skeleton-item` (`packages/demo/src/pages/components/DemoSkeletonItemPage.vue`)  
**Язык отчёта:** русский  
**Дата:** 2026-12-25

---

## Матрица окружений

| Браузер / движок | Область проверки |
| --- | --- |
| Chromium (Chrome 159, Blink) | Полный прогон `VIS`, `INT`, `BND`, `RSP` (`1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`), `A11Y` (`axe-core` Light + Dark, `forced-colors`, `prefers-reduced-motion`), RTL, `LOG` |
| Firefox (162, Gecko) | Ключевые сценарии `VIS` (Light + Dark), `INT`, `BND`, `RSP` (`1440×900`, `375×812`), `A11Y` (`axe-core` Light + Dark), RTL, `LOG` |
| WebKit (27.2) | Ключевые сценарии `VIS` (Light + Dark), `INT`, `BND`, `RSP` (`1440×900`, `375×812`), `A11Y` (`axe-core` Light + Dark), RTL, `LOG` |
| iOS Simulator (`xcrun simctl`) | Недоступен в текущем окружении |

---

## VIS — Визуальный рендеринг и соответствие дизайн-токенам

### [TC-VIS-001] Все 6 токен-вариантов внутри активного `D1Skeleton`
- Priority: P1
- Expected: Отображаются `text`, `textVariant`, `background`, `backgroundVariant`, `border`, `borderVariant` с корректными классами `d1-skeleton__*` и `aria-busy="true"`.

### [TC-VIS-002] Тёмная тема (`Dark mode`) и RTL (`dir="rtl"`)
- Priority: P1
- Expected: Чёткая адаптация всех 6 вариантов в тёмной теме и зеркалирование в RTL без горизонтального переполнения.

### [TC-VIS-003] Полиморфные теги (`h4`, `span`, `p`, `D1Button`, объектный и функциональный компоненты) и слоты
- Priority: P1
- Expected: Все теги рендерятся корректно со своими классами и слотами.

---

## INT — Функциональное поведение и состояния

### [TC-INT-001] Переключение `D1Skeleton :active` (`true` → `false` → `true`)
- Priority: P1
- Expected: При `active=false` снимается `.d1-skeleton--active` и проявляются реальные тексты всех 6 вариантов; при возврате `active=true` плейсхолдеры восстанавливаются.

### [TC-INT-002] Переключение форматов данных (`Length = 4`, `Range [2, 6]`, `String Length`, `Label = 0`, `Label = 'Static'`)
- Priority: P1
- Expected: Корректное количество слов/строки для каждого режима; `label: 0` отображается как `'0'` (не сбрасывается в автотекст).

### [TC-INT-003] Слияние `itemAttrs` и обработчика клика (`onClick`)
- Priority: P1
- Expected: Клик по элементу с `itemAttrs.onClick` увеличивает счётчик с `0` до `1`.

---

## BND — Граничные случаи и безопасность

### [TC-BND-001] XSS-экранирование, пустые значения, Unicode и длинная строка в узком контейнере (`240px`)
- Priority: P1
- Expected: `<img src=x onerror=alert(1)>` и `<script>alert(2)</script>` рендерятся как текст (`0` вставленных `<img>`/`<script>`), Unicode отображается полностью, `overflow: false`.

### [TC-BND-002] Монтирование / размонтирование (`v-if`)
- Priority: P1
- Expected: Корректное удаление и повторное монтирование без ошибок.

---

## RSP — Адаптивность

### [TC-RSP-001] Reflow на `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`
- Priority: P1
- Expected: Отсутствие горизонтального скролла страницы.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] `aria-hidden="true"` для декоративных заглушек и отключение при `aria-label`
- Priority: P1
- Expected: `decorative-a11y` имеет `aria-hidden="true"`; `labelled-a11y` имеет `aria-label="Accessible loading heading"` без `aria-hidden`.

### [TC-A11Y-002] `axe-core` WCAG 2.2 AA (Light и Dark)
- Priority: P1
- Expected: `0` компонентных нарушений в обеих темах.

### [TC-A11Y-003] `forced-colors: active` и `prefers-reduced-motion: reduce`
- Priority: P2
- Expected: Чёткие заглушки в режиме высокой контрастности; при `prefers-reduced-motion: reduce` `animation-name: none`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Ошибки консоли, `pageerror` и сетевые сбои
- Priority: P1
- Expected: `0` ошибок консоли, `0` `pageerror`, `0` упавших запросов.
