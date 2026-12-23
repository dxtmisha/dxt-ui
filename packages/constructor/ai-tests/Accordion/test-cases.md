# Спецификация тестов: Accordion (`D1Accordion`)

- **Конструктор:** `packages/constructor/src/constructors/Accordion`
- **UI-обёртка:** `packages/d1/src/components/Ui/Accordion/D1Accordion.vue`
- **Демо-страница:** `http://localhost:3001/component-accordion` (`packages/demo/src/pages/components/DemoAccordionPage.vue`)
- **Приоритеты:** `P0` критический, `P1` высокий, `P2` средний, `P3` низкий.

---

## VIS — Визуальный рендеринг и соответствие дизайн-системе

### [TC-VIS-001] Базовый рендеринг и числовые форматы
- **Priority:** P1 | **Requirement:** `label`, `description`, числовые значения
- **Steps:** Открыть `/component-accordion` при `1440×900`, проверить `Default Accordion`, `Label Only`, `2048`/`99999`.
- **Expected:** Все 3 заголовка отрендерены без обрезки и ошибок.

### [TC-VIS-002] Разделители `divider` между соседними аккордеонами
- **Priority:** P1 | **Requirement:** `props.divider` + `style.scss` (`&--divider + &--divider`)
- **Steps:** Осмотреть группу `Dividers` (`divider: true` и `divider: false`) и соседние закрытые аккордеоны.
- **Expected:** Между соседними элементами с `divider: true` отображается `border-top`; при `divider: false` линия отсутствует.

### [TC-VIS-003] Статические и динамические состояния (`open`, `disabled`, `readonly`, `selected`, `focus`, `loading`, `skeleton`)
- **Priority:** P1 | **Requirement:** Состояния `Cell` и `Accordion`
- **Steps:** Проверить все статические состояния и кнопки `Toggle Disabled`, `Toggle Loading`, `Toggle Skeleton`, `Toggle Divider`.
- **Expected:** Каждое состояние корректно обновляет классы, визуал и статус `Dynamic State`.

### [TC-VIS-004] Иконки и настройка стрелки (`icon`, `iconArrowDown`, `null`)
- **Priority:** P2 | **Requirement:** `IconLitePropsInclude`, `iconArrowDown`
- **Steps:** Проверить строковую иконку, объектную иконку с `palette`, пользовательскую стрелку и `null`.
- **Expected:** Иконки корректно отображаются или скрываются при `null`.

### [TC-VIS-005] Пользовательские слоты (`label`, `caption`, `description`, `trailing`, `body`, scoped `default`)
- **Priority:** P1 | **Requirement:** `AccordionSlots` + проброс `HEAD_SLOTS`
- **Steps:** Проверить `Custom Label Slot`, раскрыть и сверить scoped-метаданные (`isOpen`, `isShow`, `idControl`, `idBody`); проверить `Header Body Slot`.
- **Expected:** Все слоты отображаются на своих местах и получают актуальные данные.

### [TC-VIS-006] Палитры заголовка через `cellAttrs`
- **Priority:** P2 | **Requirement:** `cellAttrs`
- **Steps:** Проверить 6 заголовков (`primary`, `secondary`, `tertiary`, `green`, `amber`, `red`).
- **Expected:** Поддерживаемые пропсы применяются к `D1Cell` корректно.

---

## INT — Функциональное поведение и интерактивные состояния

### [TC-INT-001] Двусторонняя синхронизация `v-model:open` и `v-model:model-open`
- **Priority:** P1 | **Requirement:** `ModelPropsOpen`
- **Steps:** Переключать внешнюю кнопку и сам заголовок для обоих режимов.
- **Expected:** Кнопка, `DemoValue` и `aria-expanded` синхронны в обе стороны.

### [TC-INT-002] Программное управление (`expose`)
- **Priority:** P1 | **Requirement:** `toOpen`, `toClose`, `toggle`, `setOpen`, `getOpen`, `isShow`, `getMotionTransformElement`
- **Steps:** Последовательно нажать все 5 кнопок и проверить `statusValue`.
- **Expected:** Методы обновляют состояние панели и статус.

### [TC-INT-003] `clickOpen: false`, `autoClose: false` и `v-if` lifecycle
- **Priority:** P1 | **Requirement:** Поведение `MotionTransform` и очистка `watch`
- **Steps:** Проверить, что `clickOpen: false` не открывается кликом (но открывается кнопкой); `autoClose: false` не закрывается кликом вне панели; `Unmount`/`Mount` чисто работают.
- **Expected:** Все 3 сценария соответствуют контракту без ошибок консоли.

### [TC-INT-004] Эмиссия событий (`Interactive Event Tracker`)
- **Priority:** P1 | **Requirement:** `AccordionEmits`
- **Steps:** Кликнуть по заголовку для открытия и закрытия; зафиксировать `eventName` и `Payload`.
- **Expected:** Испускаются ожидаемые события без дублей.

### [TC-INT-005] Разделение авто-закрытия по группам (`group`)
- **Priority:** P1 | **Requirement:** `props.group` + `AccordionGroup`
- **Steps:**
  1. Открыть `Group A — Item 1` (`group="group-a"`).
  2. Открыть `Group B — Item 1` (`group="group-b"`).
  3. Открыть `Group A — Item 2` (`group="group-a"`).
- **Expected:**
  - После шага 2 оба элемента (`Group A — Item 1` и `Group B — Item 1`) открыты одновременно.
  - После шага 3 `Group A — Item 1` автоматически закрывается, `Group A — Item 2` открыт, а `Group B — Item 1` остаётся открытым.


### [TC-INT-006] `click` / `clickLite` от мыши и клавиатуры
- **Priority:** P1 | **Requirement:** `AccordionEmits` (`EventClickEmits`)
- **Steps:** На `Interactive Event Tracker` отдельно кликнуть по тексту и по стрелке, затем нажать `Enter` и `Space` на заголовке.
- **Expected:** Каждое действие даёт по одному `click` и `clickLite`.

### [TC-INT-007] Интерактивное содержимое заголовка
- **Priority:** P1 | **Requirement:** WCAG 2.1.1
- **Steps:** В `Header With Text Field` ввести `hello world`; в заголовке нажать кнопку мышью, `Enter` и `Space`.
- **Expected:** Пробел вводится, кнопка срабатывает всеми тремя способами, панель не переключается.

---

## BND — Граничные значения и безопасность

### [TC-BND-001] Пустые значения, `0`, отрицательные/дробные числа, `A`, длинный токен, Unicode, XSS, узкий контейнер
- **Priority:** P1 | **Requirement:** Устойчивость и экранирование
- **Steps:** Проверить все элементы группы `Boundary & Edge Cases`.
- **Expected:** `0` видим, длинная строка переносится без переполнения, `<img>`/`<script>` выведены текстом (`0` внедрённых тегов), выравнивание стрелки сохраняется.

---

## RSP — Адаптивность

### [TC-RSP-001] Десктоп `1440×900`
- **Priority:** P2 | **Expected:** Без горизонтального скролла и наложений.

### [TC-RSP-002] Планшет `768×1024` и мобильный `375×812`
- **Priority:** P1 | **Expected:** Без горизонтального переполнения и обрыва слов посередине.

### [TC-RSP-003] Узкий мобильный `320×568`
- **Priority:** P1 | **Expected:** Длинный неразрывный токен переносится без переполнения viewport.

---

## A11Y — Доступность (WCAG 2.2 AA & WAI-ARIA)

### [TC-A11Y-001] Семантика триггера, уникальность `id` и отсутствие вложенных `role="button"`
- **Priority:** P0 | **Requirement:** WCAG 4.1.1, 4.1.2, 2.4.3
- **Steps:** Инспектировать `.d1-motionTransform__head` и `.d1-cell` на `Default Accordion`, проверить уникальность `id`, вложенность `role="button"`, `tabindex="0"`, клавиши `Enter` и `Space`.
- **Expected:** Один уникальный `id`, один интерактивный триггер `role="button"` с одним `tabindex="0"`, работают клик, `Enter` и `Space`.

### [TC-A11Y-002] `disabled` и `clickOpen: false` в accessibility-дереве
- **Priority:** P1 | **Requirement:** WCAG 4.1.2, 2.4.3
- **Steps:** Инспектировать `role`, `tabindex`, `aria-disabled`, `aria-expanded` у `Disabled State` и `clickOpen: false`.
- **Expected:** Отключённый/некликабельный заголовок не остаётся активной кнопкой с `tabindex="0"` без `aria-disabled="true"`.

### [TC-A11Y-003] `aria-labelledby`, `aria-describedby` и кастомные ID
- **Priority:** P1 | **Requirement:** `AccordionHead.getBindsSection`
- **Steps:** Проверить `demo-accordion-custom-label`/`demo-accordion-custom-description` и пустой `<D1Accordion />`.
- **Expected:** Все ссылки указывают на реально существующие элементы DOM; при отсутствии `label` атрибут `aria-labelledby` опускается.

---

## LOG — Консоль, сеть и SSR

### [TC-LOG-001] Консоль, предупреждения Vue и сеть (`http://localhost:3001/component-accordion`)
- **Priority:** P1 | **Expected:** `0` ошибок консоли, `0` сетевых ошибок (`>= 400`).

### [TC-LOG-002] SSR-изоморфизм (`Accordion.ssr.test.ts`)
- **Priority:** P1 | **Expected:** `renderToString` проходит без браузерных глобалов и предупреждений.

### [TC-VIS-007] Тёмная тема и RTL
- **Priority:** P2 | **Expected:** Без переполнения, стрелка и текст зеркалируются в RTL.

### [TC-A11Y-004] Видимый фокус, reduced motion, контраст палитр
- **Priority:** P1 | **Expected:** Заметный `:focus-visible`; без анимации при `prefers-reduced-motion`; контраст текста не ниже `4.5:1`.

### [TC-INT-008] Перенос открытого аккордеона в другую группу
- **Priority:** P2 | **Requirement:** `props.group`
- **Steps:** В `Moving Between Groups` открыть оба аккордеона и нажать `Move To Target Group`.
- **Expected:** `Target Group Item` закрывается, `Movable Item` остаётся открытым.

### [TC-A11Y-005] Заголовок по `headingLevel`
- **Priority:** P2 | **Requirement:** WAI-ARIA APG (Accordion)
- **Steps:** Проверить дерево доступности `Heading Level 5`, нажать `Enter`, `Space`, кликнуть.
- **Expected:** Заголовок уровня `5` с кнопкой внутри; переключение работает; без пропа заголовка нет.
