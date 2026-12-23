# Test Cases: `D1CollageBar`

Спецификация визуального и функционального тестирования компонента `D1CollageBar` (`@dxtmisha/d1/D1CollageBar` / `@dxtmisha/constructor/CollageBar`) на стенде `http://127.0.0.1:5175/component-collage-bar`.

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Базовые форматы контента (label, description, button, icon, numeric 0)
- Priority: P1
- Requirement: Отображение всех форматов контента в Light mode (`1440×900`)
- Steps: Проверить `demo-collage-bar-label-only`, `label-desc`, `button-string`, `button-object`, `icon-object`, `zero`.
- Expected result: Все элементы отрендерены, `min-height: 48px`, `0` отображается как `"0"`.

### [TC-VIS-002] Позиции `static`, `top`, `bottom` (Light mode, default)
- Priority: P1
- Requirement: Корректное позиционирование и backdrop blur
- Steps: Осмотреть `demo-collage-bar-positions` в дефолтном состоянии.
- Expected result: `static` в потоке, `top`/`bottom` абсолютные (`z-index: 4`, `backdrop-filter: blur(4.8px)`), белый текст на тёмном scrim.

### [TC-VIS-003] Позиции `top`, `bottom` в состоянии `selected` (Light mode)
- Priority: P1
- Requirement: Читаемый контраст выбранной оверлей-панели
- Steps: Нажать `demo-collage-bar-toggle-pos-selected`.
- Expected result: Синий фон `primaryVariant` с белым текстом, контраст `≥ 4.5:1`.

### [TC-VIS-004] Слоты `#default`, `#description`, `#trailing`, `#body`
- Priority: P2
- Requirement: Проекция именованных слотов в правильные контейнеры
- Steps: Проверить `demo-collage-bar-slot-named` и `demo-collage-bar-slot-body`.
- Expected result: `#default` и `#description` в `__context`, `#trailing` (`NEW`) снаружи, `#body` внутри `__context`.

### [TC-VIS-005] Dark mode (`html.d1-dark`) — `positions` default и `selected`
- Priority: P1
- Requirement: Контраст `≥ 4.5:1` в тёмной теме (WCAG 2.2 AA 1.4.3)
- Steps: Включить `d1-dark` на `<html>`, проверить `positions` в `default` и `selected`.
- Expected result: Текст чётко читаем на тёмной подложке в обоих состояниях.

### [TC-VIS-006] RTL (`html[dir="rtl"]`) — зеркалирование layout
- Priority: P2
- Requirement: Корректное отображение в RTL
- Steps: Установить `dir="rtl"` на `<html>`, проверить `positions`.
- Expected result: Кнопки переносятся влево, текст выравнивается вправо, без обрезания.

## INT — Функциональное поведение и состояния

### [TC-INT-001] Переключение `selected` и семантические теги / ссылки
- Priority: P1
- Requirement: Реактивное состояние `selected`, `tag="div"`, `href`, `to`
- Steps: Нажать `demo-collage-bar-toggle-selected`; проверить теги `div` и `<a>` для `href`/`to`.
- Expected result: Класс `d1-collageBar--selected` включается, `tag="div"` рендерит `<div>`, `href`/`to` рендерят `<a>`.

### [TC-INT-002] Expose API и события `click`/`clickLite` с `value`, `0`, `index`
- Priority: P1
- Requirement: Контракт `EventClickInclude` (`value ?? index`) и `expose`
- Steps: Нажать `Inspect Expose`, затем кликнуть `Trigger Event`, `Trigger Zero`, `Trigger Index`.
- Expected result: `expose` возвращает `value=bar-item-1, detail=..., tag=figcaption`; события возвращают `bar-item-1`, `0`, и `bar-index-99`.

### [TC-INT-003] Жизненный цикл mount / unmount
- Priority: P2
- Requirement: Безопасное монтирование и размонтирование по `v-if`
- Steps: Нажать `demo-collage-bar-lifecycle-toggle` дважды.
- Expected result: Компонент полностью удаляется из DOM и корректно возвращается.

## BND — Граничные случаи и безопасность

### [TC-BND-001] Empty, whitespace, числа (`-5`, `12.5`, `-1`), Unicode, unbroken, clamp 2/3, XSS
- Priority: P1
- Requirement: Устойчивость верстки и экранирование XSS
- Steps: Проверить все карточки в `demo-collage-bar-boundaries`.
- Expected result: Нет горизонтального overflow, `webkitLineClamp` `2`/`3`, XSS выводится строкой без `<img>`/`<script>`.

## RSP — Адаптивность

### [TC-RSP-001] Viewports `768×1024`, `375×812`, `320×568`
- Priority: P1
- Requirement: Reflow без горизонтального скролла (WCAG 1.4.10)
- Steps: Изменить viewport и проверить `docScrollWidth <= docClientWidth`.
- Expected result: Отсутствует горизонтальный overflow на всех ширинах.

## A11Y — Доступность

### [TC-A11Y-001] `aria-labelledby`, `aria-describedby`, `aria-label`, `:focus-visible`, `prefers-reduced-motion`
- Priority: P1
- Requirement: WCAG 2.2 AA (1.4.3, 2.4.7, 2.5.8)
- Steps: Проверить ARIA-связи, размер кнопки, фокус Tab, и `prefers-reduced-motion: reduce`.
- Expected result: Все ARIA-атрибуты на месте, кнопка `>= 24×24`, видимый фокус.

## LOG — Консоль и сеть

### [TC-LOG-001] Отсутствие ошибок консоли, pageerror и failed network requests
- Priority: P1
- Requirement: Чистый runtime
- Steps: Собрать события `console`, `pageerror`, `requestfailed`, `response >= 400`.
- Expected result: `0` ошибок, `0` предупреждений, `0` упавших запросов.
