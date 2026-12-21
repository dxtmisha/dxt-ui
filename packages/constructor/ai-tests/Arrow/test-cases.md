# Тест-кейсы: `Arrow` (`D1Arrow`)

- **Компонент:** `D1Arrow` (`packages/d1/src/components/Ui/Arrow/D1Arrow.vue`)
- **Конструктор:** `packages/constructor/src/constructors/Arrow/`
- **Демо-страница:** `http://localhost:3001/component-arrow` (`packages/demo/src/pages/components/DemoArrowPage.vue`)

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Статические позиции стрелки (`top`, `bottom`, `left`, `right`)
- Priority: P1
- Requirement: Корректный рендер всех 4 статических направлений и SVG `polygon`/`polyline`
- Environment: Chromium `1440×900`
- Preconditions: Открыта страница `/component-arrow`
- Steps: Осмотреть 4 карточки секции `Static Positions`, проверить классы `--direction--*`, видимость SVG и `points`
- Expected result: Все 4 стрелки видны, направлены в нужную сторону и совпадают по фону с карточками
- Evidence: Скриншот top + измерения классов и `points`

### [TC-VIS-002] Размеры стрелки (`sm`, `md`, `lg`)
- Priority: P1
- Requirement: Соответствие `--d1-arrow-arrowWidth` / `--d1-arrow-arrowHeight` токенам `8px`, `12px`, `16px`
- Environment: Chromium `1440×900`
- Preconditions: Открыта страница `/component-arrow`
- Steps: Измерить `--d1-arrow-sys-height`, разницу `svgBox - cardBox` и `points` для `sm`, `md`, `lg`
- Expected result: Размеры точно соответствуют `8`, `12` и `16px`
- Evidence: Измерения и скриншот top

### [TC-VIS-003] Наследование фона, рамки и радиуса скругления родителя
- Priority: P1
- Requirement: Корректная передача `background`, `borderWidth`, `borderColor`, `borderRadius`, `clipPath` и видимость `.d1-arrow__border`
- Environment: Chromium `1440×900`
- Preconditions: Открыта страница `/component-arrow`
- Steps: Проверить `Solid Surface`, `Bordered 2px` и `Rounded + Border (lg)` в DOM и визуально
- Expected result: На `Solid Surface` нет `.d1-arrow__border` и `data-arrow`; на карточках с рамкой `data-arrow="border"`, рамка непрерывна и аккуратно вырезана под стрелкой без зазоров
- Evidence: Скриншот top + DOM/CSS значения

### [TC-VIS-004] Автопозиционирование по различным форматам `elementTarget`
- Priority: P1
- Requirement: Поддержка CSS-селектора и `HTMLElement` ref для всех 4 направлений (`top`, `bottom`, `left`, `right`)
- Environment: Chromium `1440×900`
- Preconditions: Открыта страница `/component-arrow`
- Steps: Проверить все 5 карточек в секции `Auto Position by Element Target Formats`
- Expected result: Каждая стрелка указывает точно на свой целевой элемент с корректным `--d1-arrow-sys-shift`
- Evidence: Скриншот mid + измерения

## INT — Функциональное поведение и переходы состояний

### [TC-INT-001] Интерактивное перемещение target и вызов `expose.update()`
- Priority: P1
- Requirement: Обновление направления/смещения при изменении координат, клике по арене, `Force update()` и смене `elementTarget`
- Environment: Chromium `1440×900`
- Preconditions: Открыта секция `Interactive Target & Exposed update()`
- Steps: Нажать `Top Left`, `Top Right`, `Bottom Center`, кликнуть по арене, нажать `Force update()`, дважды нажать `Switch Target & update()`
- Expected result: Обновляются направление, `shift`, `update() calls`, `Event` и `Payload`; динамическая стрелка переключается между Target Alpha (left) и Target Beta (right)
- Evidence: Скриншот mid + лог значений

### [TC-INT-002] Динамическое переключение `position`
- Priority: P1
- Requirement: Реактивная смена классов, `points` и `clip-path` при переключении `top`/`bottom`/`left`/`right`/`auto`
- Environment: Chromium `1440×900`
- Preconditions: Открыта секция `Dynamic Position Switching`
- Steps: Последовательно нажать все 5 кнопок позиций
- Expected result: Классы, SVG `points` и `clipPath` обновляются без ошибок
- Evidence: Таблица замеров

### [TC-INT-003] Масштабируемый родитель (`transform: scale(0.4)`)
- Priority: P1
- Requirement: Компенсация масштаба родителя в `ArrowElement.getRectUnscaled()` при расчёте `direction`, `shift`, `clipPath`
- Environment: Chromium `1440×900`
- Preconditions: Открыта секция `Scaled Parent (transform: scale(0.4))`
- Steps: Проверить значения при `scale(0.4)`, нажать `Update Scaled Arrow`, переключить на `Set scale(1)` и обратно
- Expected result: `direction`, `shift` (`110px`) и `clipPath` идентичны в обоих масштабах; inline-стили `transform`/`transition` полностью восстановлены
- Evidence: Скриншот bottom + измерения

### [TC-INT-004] Смена темы (`.d1-dark`) при активном `data-arrow="border"`
- Priority: P1
- Requirement: Обновление `--d1-arrow-sys-borderColor` при изменении только `borderColor` на предке/документе
- Environment: Chromium + unit test (`ArrowTheme.test.ts`)
- Preconditions: Карточка с рамкой и `data-arrow="border"`
- Steps: Переключить тему/цвет границы, подождать кадры `rAF` и сравнить `--d1-arrow-sys-borderColor`
- Expected result: `ArrowTheme` обнаруживает изменение `borderColor` и вызывает `parent.update()`
- Evidence: Примечание об ограничении sandbox `webview_browser` + регрессионный тест `ArrowTheme.test.ts`

### [TC-INT-005] Жизненный цикл (Unmount / Mount)
- Priority: P1
- Requirement: Корректное размонтирование и повторное монтирование без утечек и ошибок
- Environment: Chromium `1440×900`
- Preconditions: Открыта секция `SSR & Lifecycle (Mount / Unmount)`
- Steps: Нажать `Unmount Arrow`, проверить DOM и счётчик `.d1-arrow`, затем нажать `Mount Arrow`
- Expected result: Количество стрелок меняется `28 → 27 → 28`, атрибуты и `points` корректно восстанавливаются
- Evidence: Скриншот bottom + измерения

### [TC-INT-006] Прокрутка вложенного scroll-контейнера (`capture: true`)
- Priority: P1
- Requirement: Автоматическое обновление позиции стрелки при non-bubbling `scroll` внутри вложенного контейнера (`ArrowEvent.ts:109`, `{ passive: true, capture: true }`) без ручного вызова `expose.update()`
- Environment: Chromium `1440×900` + unit test (`ArrowEvent.test.ts`)
- Preconditions: Открыта секция `Nested Scroll Container (capture: true)` на `/component-arrow`
- Steps: Зафиксировать `--d1-arrow-sys-shift` и `clipPath` при `scrollLeft = 0px`, нажать `Scroll Center (150px)`, `Scroll Right (300px)` и вернуть `Scroll Left (0px)`
- Expected result: Стрелка автоматически смещается вслед за `#demo-arrow-nested-scroll-target` без вызова `expose.update()` и точно возвращается в исходное положение при `0px`
- Evidence: Скриншоты `scrollLeft: 0px` и `scrollLeft: 300px` + замеры `--d1-arrow-sys-shift` и `clipPath`

## BND — Граничные значения и устойчивость

### [TC-BND-001] Отсутствующий/пустой/пробельный target, default `position`, узкий контейнер
- Priority: P1
- Requirement: Безопасное скрытие стрелки без target и корректная верстка внутри `180px` контейнера
- Environment: Chromium `1440×900`
- Preconditions: Открыта секция `Boundary & Edge Cases`
- Steps: Проверить все 6 карточек (`No Target (auto)`, `Empty Target ""`, `Whitespace Target`, `Missing Selector`, `Default Position (omitted)`, `Narrow Box`)
- Expected result: Первые 5 имеют `--direction--hide` и скрытый SVG; `Narrow Box` не обрезается
- Evidence: Скриншот bottom + DOM-проверки

## RSP — Адаптивная вёрстка

### [TC-RSP-001] Отсутствие горизонтального переполнения на 4 разрешениях
- Priority: P1
- Requirement: Корректное отображение на desktop, tablet и mobile (`1440×900`, `768×1024`, `375×812`, `320×568`)
- Environment: Chromium
- Preconditions: Открыта страница `/component-arrow`
- Steps: Изменить viewport на каждое из 4 разрешений и проверить ширину документа/карточек
- Expected result: Нет горизонтального переполнения и обрезанных карточек
- Evidence: Мобильный скриншот `375×812` + измерения ширин

## A11Y — Доступность

### [TC-A11Y-001] `aria-hidden`, отсутствие фокуса, подписи кнопок и иерархия заголовков
- Priority: P1
- Requirement: Декоративная стрелка скрыта от скринридеров и Tab-порядка, интерактивные контролы доступны
- Environment: Chromium `1440×900`
- Preconditions: Открыта страница `/component-arrow`
- Steps: Проверить все `.d1-arrow`, секцию `Accessibility (A11y)`, подписи 13 кнопок, переход по `Tab` и заголовки страницы
- Expected result: 27/27 `.d1-arrow` имеют `aria-hidden="true"` и не имеют `tabindex`; все кнопки имеют доступные имена и получают фокус
- Evidence: Измерения DOM

## LOG — Runtime, сеть и здоровье рендеринга

### [TC-LOG-001] Ошибки консоли и сетевые запросы
- Priority: P1
- Requirement: 0 ошибок консоли/runtime и 0 неудачных сетевых запросов
- Environment: Chromium `1440×900`
- Preconditions: Сценарии `VIS`–`A11Y` выполнены
- Steps: Проверить лог консоли и список сетевых запросов
- Expected result: 0 console errors и 0 ответов с кодом `>= 400`
- Evidence: Логи браузера
