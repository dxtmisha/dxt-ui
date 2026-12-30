# Тестовая спецификация: `D1SelectionCard` (`SelectionCard`)

- **Компонент:** `D1SelectionCard` ([D1SelectionCard.vue](../../../d1/src/components/Ui/SelectionCard/D1SelectionCard.vue))
- **Конструктор:** `SelectionCard` ([SelectionCard.ts](../../src/constructors/SelectionCard/SelectionCard.ts), [SelectionCardDesign.tsx](../../src/constructors/SelectionCard/SelectionCardDesign.tsx), [SelectionCardState.ts](../../src/constructors/SelectionCard/SelectionCardState.ts))
- **Демо-стенд:** `/component-selection-card` ([DemoSelectionCardPage.vue](../../../demo/src/pages/components/DemoSelectionCardPage.vue))
- **Storybook:** [D1SelectionCard.stories.ts](../../../d1/src/components/Ui/SelectionCard/D1SelectionCard.stories.ts)

## Матрица покрытия

| Область контракта | Тест-кейсы |
|---|---|
| Radio-группа (`v-model:selected` + `name` + `valueVariant`), иконки, `meta`, `badge`, `description`, `caption` | `TC-VIS-001`, `TC-INT-001` |
| Checkbox-группа (`multiple` + массив `selected`, CSS-галочка `✓`) и автономный boolean-режим (`v-model`) | `TC-VIS-001`, `TC-INT-002` |
| Раскладки: `indicatorPosition="end"`, `indicatorHide`, `horizontal`, `compact`, `invalid` | `TC-VIS-002`, `TC-BND-001` |
| Размеры `sm`/`md`/`lg` (выравнивание индикатора в `lg`), `roundedFull`, палитры `emerald`/`amber`/`red`, тёмная тема | `TC-VIS-003`, `TC-VIS-004` |
| Состояния `disabled`, `readonly`, `RTL` и структурированный `skeleton` | `TC-VIS-005`, `TC-INT-003` |
| Программное API `expose` (`toggle()`, `focus()`, `isSelected()`) | `TC-INT-004` |
| Адаптивность (`1440×900`, `768×1024`, `375×812`, `320×568`) | `TC-RSP-001`, `TC-RSP-002` |
| Доступность (WCAG 2.2 AA: нативный `<input type="radio|checkbox">` внутри `<label>`, `aria-invalid`, `aria-labelledby`, `aria-describedby`, `:focus-visible` с `outline-offset: 2px`, клавиатура `Tab`/`Space`/стрелки) | `TC-A11Y-001`, `TC-A11Y-002` |
| Консоль, сеть, события и кросс-браузерность | `TC-LOG-001`, `TC-LOG-002` |

---

## VIS — Визуальное отображение и соответствие дизайн-системе

### [TC-VIS-001] Карточки Radio-группы и Checkbox-группы (`multiple` с чёткой галочкой `✓`)
- **Приоритет:** P0
- **Среда:** Chromium, 1440×900, светлая тема
- **Шаги:** Открыть `/component-selection-card`, проверить секции 1 и 2.
- **Ожидаемый результат:** Выбранная radio-карточка (`Express courier`) имеет акцентную рамку, заливку и круглую точку; выбранная checkbox-карточка (`Gift wrapping`) имеет скруглённый квадратный индикатор с чёткой галочкой `✓` (не круглой точкой); бейдж `Fast`, `meta` (`$4.90`), описание и подпись ровно выровнены.
- **Доказательства:** Скриншот.

### [TC-VIS-002] Раскладки `indicatorPosition="end"`, `indicatorHide`, `horizontal`, `compact`, `invalid`
- **Приоритет:** P1
- **Среда:** Chromium, 1440×900, светлая тема
- **Шаги:** Проверить секцию 3.
- **Ожидаемый результат:** При `indicatorPosition="end"` индикатор расположен справа, при этом контент остаётся слева; при `indicatorHide` визуальный индикатор отсутствует; карточка `invalid` имеет красную рамку и красную подпись ошибки `Please select a valid payment card`.
- **Доказательства:** Скриншот.

### [TC-VIS-003] Размеры `sm`/`md`/`lg`, `roundedFull` и палитры `emerald`/`amber`/`red`
- **Приоритет:** P1
- **Среда:** Chromium, 1440×900, светлая тема
- **Шаги:** Проверить секцию 4.
- **Ожидаемый результат:** Все 6 карточек с `:value="true"` отображаются выбранными (без ложного `false` от Vue boolean-коэрции); у `size="lg"` индикатор выровнен с заголовком, `roundedFull` имеет мягкое скругление (`24px`), а `emerald`/`amber`/`red` перекрашивают рамку, фон и индикатор.
- **Доказательства:** Скриншот.

### [TC-VIS-004] Тёмная тема (`.d1-dark`)
- **Приоритет:** P1
- **Среда:** Chromium, 1440×900, тёмная тема
- **Шаги:** Переключить тему на `Theme: Dark` и проверить все 5 секций (включая `disabled`, `readonly`, `invalid`, `multiple`, `skeleton`).
- **Ожидаемый результат:** Текст, подписи, рамки `disabled` (видимый контур, без «растворения»), белая/светлая галочка `multiple` и фокусные кольца сохраняют контраст.
- **Доказательства:** Скриншот тёмной темы.

### [TC-VIS-005] Состояния `disabled`, `readonly`, `RTL` и `skeleton`
- **Приоритет:** P1
- **Среда:** Chromium, 1440×900, светлая и тёмная темы
- **Шаги:** Проверить секцию 5 (`Disabled card`, `Readonly selected`, арабская карточка `توصيل سريع`, `Loading option` в `D1Skeleton`).
- **Ожидаемый результат:** `Disabled card` имеет приглушённый текст/описание и видимую нейтральную рамку; `Readonly selected` сохраняет визуальный выбор; RTL зеркально выровнен; в `skeleton` видны заглушки индикатора, заголовка и описания.
- **Доказательства:** Скриншот.

---

## INT — Функциональное поведение и цепочки взаимодействий

### [TC-INT-001] Переключение Radio-группы и синхронизация `v-model:selected` + `Event log`
- **Приоритет:** P0
- **Среда:** Chromium, 1440×900
- **Шаги:** В секции 1 кликнуть `Store pickup`, затем `Parcel locker`.
- **Ожидаемый результат:** `Selected delivery` обновляется `courier → pickup → locker`, класс `d1-selectionCard--selected` переходит строго на одну карточку, `Event log` фиксирует `change: variant=... selected=true`.

### [TC-INT-002] Множественный выбор (`multiple`) и автономный boolean `v-model`
- **Приоритет:** P0
- **Среда:** Chromium, 1440×900
- **Шаги:** В секции 2 кликнуть `Printed greeting card` (добавить `card`), затем снять `Gift wrapping` (убрать `gift`), затем кликнуть `Leave at door (contactless)` дважды (`false → true → false`).
- **Ожидаемый результат:** `State` синхронно показывает `addons=[gift, card]` → `addons=[card]` и `standalone=true` → `standalone=false`.

### [TC-INT-003] Блокировка изменений в `disabled` и `readonly`
- **Приоритет:** P0
- **Среда:** Chromium, 1440×900
- **Шаги:** Попытаться кликнуть по `Disabled card` и `Readonly selected` в секции 5.
- **Ожидаемый результат:** Ни одна из карточек не меняет состояние и не генерирует событие `change`.

### [TC-INT-004] Программное API `expose` (`toggle()`, `focus()`, `isSelected()`)
- **Приоритет:** P1
- **Среда:** Chromium, 1440×900
- **Шаги:** В секции 5 нажать `toggle()`, затем `isSelected()`, затем `focus()`, затем снова `toggle()`.
- **Ожидаемый результат:** `Expose result` обновляется `toggle() -> true` → `isSelected()=true` → `focus() called, isSelected()=true` → `toggle() -> false`, карточка `Exposed card` визуально переключается синхронно.

---

## BND — Граничные случаи и устойчивость

### [TC-BND-001] Карточка с `indicatorHide` и `invalid` остаётся интерактивной
- **Приоритет:** P1
- **Среда:** Chromium, 1440×900
- **Шаги:** Кликнуть по `Hidden indicator card` и `Required selection` (`invalid`) в секции 3.
- **Ожидаемый результат:** Обе карточки переключают класс `--selected`; у `invalid` при выборе сохраняется красная рамка ошибки (`&:not(.d1-selectionCard--invalid)`).

---

## RSP — Адаптивность и мобильное поведение

### [TC-RSP-001] Мобильный вьюпорт `375×812` и `320×568`
- **Приоритет:** P0
- **Среда:** Chromium, 375×812 и 320×568
- **Шаги:** Проверить все 5 секций на `375×812` и `320×568`.
- **Ожидаемый результат:** Карточки, длинные описания, `meta` и бейдж `Fast` переносятся аккуратно без горизонтального скролла страницы и перекрытия текста.
- **Доказательства:** Скриншот `375×812`.

### [TC-RSP-002] Планшетный вьюпорт `768×1024`
- **Приоритет:** P2
- **Среда:** Chromium, 768×1024
- **Шаги:** Проверить сетку размеров/палитр в секциях 4 и 5 на ширине `768px`.
- **Ожидаемый результат:** Все flex-ряды переносятся ровно без обрезаний.

---

## A11Y — Доступность (WCAG 2.2 AA & WAI-ARIA)

### [TC-A11Y-001] Нативные скрытые `<input>` внутри `<label>`, `aria-invalid`, `aria-labelledby`, `aria-describedby`
- **Приоритет:** P0
- **Среда:** Chromium, 1440×900
- **Шаги:** Проверить DOM карточек секций 1, 2, 3, 5.
- **Ожидаемый результат:** Radio-карточки содержат `<input type="radio" name="delivery">`, `multiple` — `<input type="checkbox">`, `invalid` — `aria-invalid="true"`, `disabled` — нативный `disabled`, `readonly` — не имеет `disabled` и блокирует мутацию.

### [TC-A11Y-002] Клавиатурная навигация (`Tab`, `Space`, стрелки в radio-группе) и видимое кольцо `:focus-visible`
- **Приоритет:** P0
- **Среда:** Chromium, 1440×900
- **Шаги:** Сфокусировать клавиатурой (`Tab`) карточку в секции 1, переключить вариант клавишей `ArrowDown`, затем перейти `Tab` в секцию 2 и переключить checkbox-карточку клавишей `Space`.
- **Ожидаемый результат:** Вокруг всей карточки виден чёткий фокусный контур (`outline-offset: 2px`), `ArrowDown` переключает radio-группу, `Space` переключает checkbox-карточку.

---

## LOG — Консоль, сеть, события и кросс-браузерность

### [TC-LOG-001] Чистота консоли, отсутствие `pageerror` и сетевых ошибок
- **Приоритет:** P0
- **Среда:** Chromium
- **Шаги:** Проверить логи консоли и сеть после полного прогона.
- **Ожидаемый результат:** `0` ошибок консоли, `0` предупреждений Vue, `0` `pageerror`, `0` сетевых ошибок.

### [TC-LOG-002] Кросс-браузерный прогон в Firefox (Gecko) и WebKit
- **Приоритет:** P2
- **Среда:** Firefox (Gecko) / WebKit
- **Шаги:** Проверить radio/checkbox-выбор и `:has(:focus-visible)` в Firefox и WebKit при наличии бинарников.
- **Ожидаемый результат:** Совпадение поведения с Chromium (или `⏭️` при отсутствии движков).
