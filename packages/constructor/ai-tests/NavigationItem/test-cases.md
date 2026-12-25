# Тестовая спецификация: `NavigationItem` (`D1NavigationItem`)

- **Целевой URL:** `http://127.0.0.1:4173/component-navigation-item`
- **Демо-стенд:** [`DemoNavigationItemPage.vue`](../../../demo/src/pages/components/DemoNavigationItemPage.vue)
- **Исходники:** [`NavigationItem`](../../src/constructors/NavigationItem), [`ListItem`](../../src/constructors/ListItem), [`D1NavigationItem`](../../../d1/src/components/Ui/NavigationItem/D1NavigationItem.vue)
- **Браузерная матрица:** Chromium (`Chrome 159.0.8154.113`), Firefox (`162.0.1`), WebKit (`27.2`), встроенный браузер-субагент; отдельно `320×568`, `375×812`, `640×900`, `768×1024`, `1024×768`, `1440×900`, `1920×1080`, Light/Dark, RTL/LTR, `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 Text Spacing и `axe-core`.

---

## Матрица покрытия контракта

| Область контракта | Кейсы | Статус покрытия |
| --- | --- | --- |
| Текстовые слоты/пропы (`label`, `prefix`, `caption`, `suffix`, `description`, `0`) | `TC-VIS-001`, `TC-BND-001` | Полное |
| Состояния (`focus`, `open`, `selected`, `selectedChild`, `disabled`, `readonly`, `loading`, `selected + disabled`, `disabled + caption/suffix`, `loading: { visible: false }`, `skeleton`) | `TC-VIS-002`, `TC-INT-001`, `TC-INT-006` | Полное |
| Иконки (`icon`, `iconTrailing`, `iconTurn`, `iconDir`, `iconAlign`, `iconTop`) и декоративные слоты/бейджи (`D1Icon`, `D1Badge`) | `TC-VIS-003` | Полное |
| Размеры (`sm`/`md`/`lg`), `divider`, `dense`, `controlPosition` | `TC-VIS-004`, `TC-RSP-001` | Полное |
| `24` палитры и `fill` + `Custom Fill + Checkbox` (Light + Dark Mode) | `TC-VIS-005` | Полное |
| Теги (`a`, `button`, `div`, `span`, `li`, `href`, `to`, `disabled/readonly + href`) | `TC-VIS-006` | Полное |
| RTL-направление (`dir="rtl"`) | `TC-VIS-007` | Полное |
| `selectionStyle` (`none`, `checkbox`, `radio`, `checkmark`), переключение и изоляция контролов (`inert`) | `TC-INT-002`, `TC-A11Y-001` | Полное |
| Фильтрация и подсветка (`filterMode`, `highlight`, `search`, `highlightLengthStart`) | `TC-INT-003` | Полное |
| События (`click`, `clickLite`), клавиатурная активация и `Expose API` | `TC-INT-004` | Полное |
| Ленивый рендеринг (`lazy`, `lazyCacheHeight`) и жизненный цикл | `TC-INT-005` | Полное |
| Граничные значения (`0`, `""`, длинные слова, Unicode, XSS, узкий `240px` контейнер) | `TC-BND-001`, `TC-BND-002` | Полное |
| Адаптивность (`1920`..`320px`) и перенос на мобильных | `TC-RSP-001`, `TC-RSP-002` | Полное |
| Доступность (`axe-core`, `Tab`/`:focus-visible`, `forced-colors`, `prefers-reduced-motion`, 200% reflow/text-spacing) | `TC-A11Y-001`, `TC-A11Y-002`, `TC-A11Y-003` | Полное |
| Консоль, сеть, перезагрузка и навигация | `TC-LOG-001` | Полное |

---

## VIS — Визуальное соответствие

### `[TC-VIS-001]` Базовый рендеринг и текстовые форматы (`Basic & Data Formats`)
- **Приоритет:** P1
- **Браузеры:** Chrome `1440×900`, Firefox `1440×900`, WebKit `1440×900`
- **Шаги:** Открыть секцию `Basic & Data Formats`, проверить высоты и выравнивание `Simple Label`, `Default Slot Label`, строки с `0`, `Full Text Composition`, `Decorative Caption`.
- **Ожидаемый результат:** Все текстовые зоны (включая числовой `0`) отображаются без наложений и обрезания.

### `[TC-VIS-002]` Визуальные состояния и `Skeleton`
- **Приоритет:** P1
- **Шаги:** Проверить `Default`, `Focus`, `Open`, `Selected`, `Selected Child`, `Selected + Disabled`, `Disabled Metadata` (`caption`/`suffix`), `Readonly`, `Disabled`, `Loading Boolean`, `Loading Object`, `Loading Hidden Object (enabled)` и `Skeleton`.
- **Ожидаемый результат:** Каждое состояние визуально различимо; при `Selected + Disabled` фон сбрасывается в `transparent`, у `Disabled Metadata` `caption`/`suffix` приглушаются с opacity `disabled`.

### `[TC-VIS-003]` Иконки (`iconAlign`, `iconTop`, `iconDir`, `iconTurn`) и бейджи
- **Приоритет:** P1
- **Шаги:** Проверить выравнивание иконок (`center` vs `edge`), поворот `iconTurn`, позиционирование по первой строке при `iconTop` (`description` из нескольких строк) и бейджи (`new`, `12`, `99+`, dot, `amber`, статический слот `D1Badge`).
- **Ожидаемый результат:** В `Icon Top Aligned` иконки смещены к первой строке описания; бейджи не наезжают на текст и не вызывают переполнения.

### `[TC-VIS-004]` Размеры (`sm`/`md`/`lg`), `divider`, `dense` и `controlPosition`
- **Приоритет:** P1
- **Шаги:** Измерить высоту `Size SM` (`40px`), `Size MD` (`48px`), `Size LG` (`56px`), наличие разделителей и порядок чекбокса при `controlPosition="start" | "end"`.
- **Ожидаемый результат:** Высоты соответствуют токенам (`40/48/56px`), разделители отображаются, `start`/`end` располагают контрол в начале или конце строки.

### `[TC-VIS-005]` Все 24 палитры и `Custom Fill` в Light и Dark Mode
- **Приоритет:** P1
- **Шаги:** Измерить цвета фона и текста всех 24 палитр (`selected`), состояний `open`/`focus`/`selectedChild`, `Custom Fill` (`#ef444429`, `rgb(0 128 255 / 0.16)`, `rgba(255, 165, 0, 0.28)`) и `Custom Fill + Checkbox` в Light и Dark Mode; проверить `z-index` контрола поверх `--fill--custom:before`.
- **Ожидаемый результат:** Контраст текста >= `4.5:1` в обеих темах, `&__control` (`z-index: 4`) отрисовывается поверх заливки `fill` (`z-index: 2`).

### `[TC-VIS-006]` Теги и ссылки (`tag="a"`, `button`, `div`, `span`, `li`, `href`, `to`) в Light и Dark Mode
- **Приоритет:** P1
- **Шаги:** Осмотреть и измерить стили `Tag Button`, `Anchor Link (href)`, `Router Navigation`, `Router Route Object`, `Disabled Link (href)` и `Readonly Link (href)` в Light и Dark Mode.
- **Ожидаемый результат:** `<button>` растягивается на всю ширину (`100%`), наследует шрифт и выравнивание без UA-фона; ссылки не имеют браузерного синего цвета `#0000ee` и подчёркивания; у `Disabled Link` / `Readonly Link` атрибут `href` удалён и проставлены `role="link"` + `aria-disabled="true"`.

### `[TC-VIS-007]` Направление RTL (`Direction: RTL`)
- **Приоритет:** P2
- **Шаги:** Включить `Direction: RTL` (`dir="rtl"`), проверить порядок элементов (`prefix`/`label`/`caption`/`suffix`/`badge`) и ширину документа.
- **Ожидаемый результат:** Зеркальное перестроение без горизонтального скролла (`scrollWidth === innerWidth`).

---

## INT — Функциональность и взаимодействия

### `[TC-INT-001]` Динамическое управление состояниями и блокировка guarded-элементов
- **Приоритет:** P1
- **Шаги:** Кликнуть по `Readonly (guarded)`, `Disabled (guarded)`, `Loading Boolean (guarded)`, `Disabled Link (href)`, `Readonly Link (href)`, затем проверить клик по `Loading Hidden Object (enabled)` и переключить кнопки `focus`, `open`, `selected`, `selectedChild`, `disabled`, `readonly`, `loading` у `Dynamic Controlled Item`.
- **Ожидаемый результат:** `blockedTriggerCount` остаётся `0`; `Loading Hidden Object` срабатывает и обновляет `payload`; состояние `Dynamic Controlled Item` обновляется реактивно.

### `[TC-INT-002]` Стили выбора (`checkbox`, `radio`, `checkmark`) и клавиатурная навигация мимо контрола
- **Приоритет:** P1
- **Шаги:** Кликнуть по `Selection Checkbox`, `Selection Radio Alpha`/`Beta`; перевести фокус на `Selection None` и нажать `Tab`.
- **Ожидаемый результат:** Выбор переключается синхронно; `.d1-navigationItem__control` отмечен `aria-hidden="true"` + `inert`, поэтому `Tab` с `Selection None` переходит сразу к следующей кнопке (`Query: 'app'`), минуя вложенные `<input>`.

### `[TC-INT-003]` Цепочка фильтрации и подсветки (`Highlight & Filter Mode`)
- **Приоритет:** P1
- **Шаги:** Переключать `Query: 'ban'` -> `Clear Query` -> `Query: 'app'` и проверять число видимых элементов, `<span class="...__highlight">`, совпадение по `value`/`search` и `highlightLengthStart="3"`.
- **Ожидаемый результат:** Счёт элементов меняется строго по фильтру (`1 -> 6 -> 4`).

### `[TC-INT-004]` События (`click`, `clickLite`), клавиатурная активация и `Expose API`
- **Приоритет:** P1
- **Шаги:** Кликнуть по `Interactive NavigationItem`, нажать `Read Expose Methods`, нажать `Enter` и `Space` на `Keyboard Focusable Item`.
- **Ожидаемый результат:** `expose` возвращает `{ value, detail }`, `payload` совпадает, `keyboardActivationCount` равен `2`.

### `[TC-INT-005]` Ленивый рендеринг (`lazy`) и жизненный цикл (`Unmount` / `Mount`)
- **Приоритет:** P2
- **Шаги:** Измерить количество `.d1-navigationItem--lazy--hidden` до и после прокрутки `.demo-navigation-item-page__lazy`; переключить `Unmount Item` -> `Mount Item`.
- **Ожидаемый результат:** Элементы раскрываются при прокрутке (`16 -> 12` скрытых), размонтирование удаляет элемент (`0`), повторное монтирование восстанавливает (`1`) без ошибок наблюдателя.

### `[TC-INT-006]` Переключение `Skeleton` (`isSkeleton`)
- **Приоритет:** P2
- **Шаги:** Переключить `isSkeleton: true` -> `isSkeleton: false`.
- **Ожидаемый результат:** Классы `.d1-skeleton__textVariant` полностью снимаются и возвращаются обратно без артефактов.

---

## BND — Граничные случаи и безопасность

### `[TC-BND-001]` Нулевые, пустые и пробельные значения
- **Приоритет:** P2
- **Шаги:** Проверить рендер элемента с `:label="0"`, `:prefix="0"`, `:caption="0"`, `:suffix="0"`, `:description="0"`, `:badge="0"` и элементов с `""`, `"   "`, `undefined`, `'A'`.
- **Ожидаемый результат:** Все `0` отображаются в DOM, пустые/undefined значения не вызывают сбоев макета.

### `[TC-BND-002]` Длинный текст, Unicode, узкий `240px` контейнер и XSS-экранирование
- **Приоритет:** P1
- **Шаги:** Проверить перенос `72`-символьной строки `AAA...`, вьетнамских диакритик/эмодзи (`Học tiếng Việt / Привет мир 🚀🔥✨`), контейнера `240px` и строки `<img src=x onerror=alert(1)>`.
- **Ожидаемый результат:** Строка переносится без горизонтального переполнения, `<img>` внутри узла отсутствует (`xssImgCount: 0`).

---

## RSP — Адаптивность

### `[TC-RSP-001]` Десктоп и планшет (`1920×1080`, `1440×900`, `1024×768`, `768×1024`)
- **Приоритет:** P1
- **Шаги:** Проверить ширину документа и перестроение `controlPosition="auto*"` на брейкпоинтах.
- **Ожидаемый результат:** `scrollWidth === innerWidth`, контролы сдвигаются на `order: 4` выше порога брейкпоинта.

### `[TC-RSP-002]` Мобильные вьюпорты (`375×812` и `320×568`)
- **Приоритет:** P1
- **Браузеры:** Chrome, Firefox, WebKit
- **Шаги:** Открыть на `375×812` и `320×568`, проверить `scrollWidth === innerWidth` и перенос слов в `Full Text Composition`.
- **Ожидаемый результат:** Отсутствие горизонтального скролла (`scrollWidth === innerWidth`) и отсутствие посимвольного разрыва коротких слов (`Caption`, `Shortcut`).

---

## A11Y — Доступность (WCAG 2.2 AA)

### `[TC-A11Y-001]` Автоматический аудит `axe-core` (Light и Dark Mode)
- **Приоритет:** P1
- **Шаги:** Запустить `axe.run` (`wcag2a/aa`, `wcag21a/aa`, `wcag22aa`, `best-practice`) в обеих темах.
- **Ожидаемый результат:** `0` нарушений в Light и Dark Mode.

### `[TC-A11Y-002]` Клавиатурный фокус (`:focus-visible`), `forced-colors` и `200%` reflow / WCAG 1.4.12
- **Приоритет:** P1
- **Шаги:** Перейти клавишей `Tab` на `Keyboard Focusable Item`, проверить `outline` в обычном режиме и `forcedColors: 'active'`, а также reflow при `640×900` с text-spacing `1.5 / 0.12em / 0.16em`.
- **Ожидаемый результат:** Видимое фокусное кольцо (`outline: 4px solid ...`) в обычном режиме и системный фокус (`dashed`) в `forced-colors`, отсутствие горизонтального скролла при WCAG 1.4.12.

### `[TC-A11Y-003]` Поддержка `prefers-reduced-motion: reduce`
- **Приоритет:** P1
- **Шаги:** Эмулировать `reducedMotion: 'reduce'` и измерить computed `transitionDuration` на `.d1-navigationItem`.
- **Ожидаемый результат:** `transitionDuration === '0s'` (`WCAG 2.3.3`).

---

## LOG — Консоль, сеть и навигация

### `[TC-LOG-001]` Чистота консоли, отсутствие сетевых ошибок и перезагрузка
- **Приоритет:** P1
- **Браузеры:** Chrome, Firefox, WebKit
- **Шаги:** Проконтролировать консоль, ошибки JS, сетевые запросы и выполнить `page.reload()` на `/component-navigation-item`.
- **Ожидаемый результат:** `0` JS-ошибок, `0` failed requests, `0` предупреждений компонента/Vue.
