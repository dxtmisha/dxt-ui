# Тест-кейсы Cell (`D1Cell`)

Стенд: `http://127.0.0.1:4173/component-cell` (`packages/demo/src/pages/components/DemoCellPage.vue`).

## VIS — Визуальный рендеринг и соответствие стилям

### [TC-VIS-001] Варианты, отступы, разделители, иконки и состояния ячейки в светлой теме
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit (`1440×900`, Light/LTR)
- Шаги: Открыть стенд, проверить рендер всех групп (`Basic`, `Tags & Links`, `States & Dynamic`, `Loading & Skeleton`, `Icons & Modifiers`, `Dividers`, `Padding`, `Slots`), `data-divider`, отступы `padding` (`sm`, `md`, `lg`, `ySm`, `yMd`, `yLg`, `none`, `paddingByIndent: false`), `iconTop` (`align-self: start`), `D1Skeleton` и `D1Progress`.
- Ожидаемый результат: Все элементы отображаются без наложений и переполнения; `divider` рисует разделитель `1px` между смежными активными ячейками; отступы и выравнивание иконок соответствуют модификаторам.

### [TC-VIS-002] Тёмная тема (`html.d1-dark`)
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit (`1440×900`, `html.d1-dark`)
- Шаги: Переключить корневой класс `d1-dark`, проверить цвета текста, фона `selected` и читаемость.
- Ожидаемый результат: Цвета адаптируются под тёмную палитру, текст и состояния различимы.

### [TC-VIS-003] RTL-направление (`dir="rtl"`)
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit (`1440×900`, `dir="rtl"`)
- Шаги: Установить `dir="rtl"`, проверить зеркалирование `iconDir`/`iconTrailing`, позиции основной и хвостовой иконок, отступы и отсутствие горизонтального переполнения.
- Ожидаемый результат: Макет зеркалируется (`direction: rtl`), ведущая иконка справа, завершающая слева, переполнения нет.

## INT — Интерактивность и состояния

### [TC-INT-001] Клик, `Enter`, `Space`, fallback `index` и `expose` (`getValue`, `getDetail`)
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit (`1440×900`)
- Шаги: Нажать мышью, затем `Enter` и `Space` на `Interactive Cell`; нажать `Index Fallback Cell`; проверить `Read getValue()`, `Read getDetail()` и `Switch Value & Detail`.
- Ожидаемый результат: Генерируются `click` и `clickLite` с `value` и `detail`; при отсутствии `value` используется `index`; `expose`-методы возвращают актуальные значения после реактивного обновления.

### [TC-INT-002] Блокировка событий в `disabled`, `readonly` и `loading`
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit (`1440×900`)
- Шаги: Выполнить клик, `Enter` и `Space` на `Blocked Disabled Cell`, `Blocked Readonly Cell`, `Blocked Loading Cell`.
- Ожидаемый результат: Счётчик `Blocked Click Count` остаётся `0`, курсор `default`.

### [TC-INT-003] Роутер-переход `to` без перезагрузки и блокировка недоступных ссылок
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit (`1440×900`)
- Шаги: Проверить клик и `Enter` по `Blocked Disabled Link`, `Blocked Readonly Link`, `Blocked Loading Link`; затем активировать `Cell with Router Object` при маркере `window.__staySameDoc = true`.
- Ожидаемый результат: Недоступные ссылки не имеют `href` и не вызывают переход; `Cell with Router Object` переводит на `/` без перезагрузки документа.

### [TC-INT-004] Управляемые состояния (`Toggle Selected`, `Toggle Loading`, `Toggle Skeleton`, `iconTurn`)
- Приоритет: P2
- Окружение: Chromium, Firefox, WebKit (`1440×900`)
- Шаги: Нажать `Icon Turn Toggle`; в группе `Interactive State Toggles` отключить `Skeleton` и включить `Selected` и `Loading`.
- Ожидаемый результат: Иконка получает/снимает `d1-icon--turn`; управляемая ячейка получает `d1-cell--selected`, `aria-current="true"`, `aria-disabled="true"` и `.d1-cell__loading`.

### [TC-INT-005] Монтирование и размонтирование (`Toggle Mount`) и потребители (`Surface`, `Accordion`)
- Приоритет: P2
- Окружение: Chromium, Firefox, WebKit (`1440×900`)
- Шаги: Нажать `Toggle Mount` дважды; открыть `/component-surface` и `/component-accordion`.
- Ожидаемый результат: Ячейка корректно удаляется из DOM и монтируется повторно без ошибок; `D1Surface` и `D1Accordion` рендерят встроенные `Cell`.

## BND — Граничные случаи и безопасность

### [TC-BND-001] Пустые значения, `0`, отрицательные/дробные числа, Unicode, XSS и узкий контейнер `220px`
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit (`1440×900`)
- Шаги: Проверить рендер `""`, `"   "`, `0`, `-42`, `3.14`, `Tiếng Việt / Кириллица / 🚀 & <>`, `<img src=x onerror=alert(1)>` и перенос длинного слова в `.demo-cell-page__narrow` (`220px`).
- Ожидаемый результат: `0`/`-42`/`3.14` и Unicode отображаются полностью, HTML экранирован (0 инъекций `<img>`/`<script>`), длинный текст переносится внутри `220px` без горизонтального скролла.

## RSP — Адаптивность

### [TC-RSP-001] Отсутствие переполнения и срабатывание `dividerLabel` на `1440`, `1024`, `768`, `375`, `320`
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit
- Шаги: Изменить ширину вьюпорта на `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`; проверить `scrollWidth <= clientWidth` и нижнюю границу `Divider Label adaptiveSm`/`adaptiveMd`.
- Ожидаемый результат: Переполнения нет ни на одной ширине; на `375`/`320` включается разделитель `1px` под `.d1-cell__context`.

## A11Y — Доступность

### [TC-A11Y-001] Семантика, роли, `aria-disabled`, `aria-selected`, `aria-current`, `labelId`/`descriptionId` и `axe-core`
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit (`axe-core` WCAG 2.2 AA в Chromium)
- Шаги: Проверить атрибуты недоступных ссылок (`role="link"`, `aria-disabled="true"`, отсутствие `href`), `Role Option` vs `Selected Role Option` (`aria-selected="true"`), `Selected State` (`aria-current="true"`), `demo-cell-custom-label`/`demo-cell-custom-description` и прогон `axe-core`.
- Ожидаемый результат: Нарушений WCAG 2.2 AA на компоненте `Cell` нет (допустимо только штатное снижение контраста у `disabled`-элементов по WCAG 1.4.3).

### [TC-A11Y-002] Видимый фокус с клавиатуры (`:focus-visible`)
- Приоритет: P1
- Окружение: Chromium, Firefox (`Tab`), WebKit
- Шаги: Сфокусировать интерактивную ячейку клавиатурой и измерить `outline`.
- Ожидаемый результат: Видимый контур `4px solid rgba(30, 64, 175, 0.72)`.

### [TC-A11Y-003] Режимы `forced-colors: active` и `prefers-reduced-motion: reduce`
- Приоритет: P2
- Окружение: Chromium, Firefox, WebKit
- Шаги: Включить `forcedColors: 'active'` и `reducedMotion: 'reduce'`, проверить контуры состояний `Selected State` и `Focus State`.
- Ожидаемый результат: `Selected State` имеет `outline-style: solid`, `Focus State` — `outline-style: dashed`.

## LOG — Консоль, сеть и рантайм

### [TC-LOG-001] Отсутствие ошибок консоли, исключений страницы и сетевых сбоев
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit
- Шаги: Собрать `console.error`, `pageerror` и HTTP-статусы `>= 400` за весь сценарий тестирования.
- Ожидаемый результат: `0` ошибок консоли, `0` исключений, `0` упавших запросов.
