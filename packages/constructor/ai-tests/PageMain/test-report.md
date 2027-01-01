# Отчёт визуального и функционального тестирования: `PageMain` (`D1PageMain`)

## 1. Итоговое резюме

- **Целевой компонент:** `D1PageMain` (`packages/d1/src/components/Ui/PageMain/D1PageMain.vue`) на базе конструктора `PageMain` (`packages/constructor/src/constructors/PageMain/`)
- **Демо-страница:** `http://localhost:3001/component-page-main` (`packages/demo/src/pages/components/DemoPageMainPage.vue`)
- **Дата и время прогона:** `2027-01-01T14:46:23+07:00`
- **Окружение:** Google Chrome (Blink, Playwright headless), macOS; вьюпорты: `1440×900`, `768×1024`, `375×812`; тема: Light, направление: LTR
- **Покрытие:** **9 из 9** сценариев пройдено (**9 ✅**, **0 ❌**, **0 ⚠️**, **0 ⏭️**)
- **Ограничения окружения:** Проверка в Firefox, WebKit и iOS Simulator в рамках этого прогона не выполнялась (проверено в реальном Chrome/Blink + Storybook Vitest Browser/Playwright).

---

## 2. Матрица результатов

### VIS — Визуальный рендеринг и соответствие дизайн-токенам

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый рендеринг `D1PageMain` с глобальными отступами и `gap` (1440×900) | ✅ | Тег `MAIN`, класс `d1-pageMain`, `display: flex`, `flex-direction: column`, `box-sizing: border-box`, `padding-inline: 16px`, `padding-block: 8px`, `row-gap: 32px`. Визуально ровно, без наложений. | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png) |
| `TC-VIS-002` | Переопределение CSS-токенов `--d1-pageMain-paddingX`, `--d1-pageMain-paddingY`, `--d1-pageMain-gap` | ✅ | Вариант `padding-none`: `padding: 0px`, `row-gap: 32px`. Вариант `spacing-large`: `padding-inline: 48px`, `padding-block: 32px`, `row-gap: 24px`. | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png) |

### INT — Функциональное поведение и интерактивные состояния

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Динамическое переключение `tag` и `area` (с `D1Area`) | ✅ | `MAIN` (`#page`) → `SECTION` (`#content`) → `ARTICLE` (`#default`) → `ARTICLE` + `area=undefined` (`#page` из `defaultsPageMain`). | ![TC-INT-001](./screenshots/TC-INT-001-chromium-1440x900.png) |
| `TC-INT-002` | Прокидывание `@click`, `aria-label` и `expose().elementHtml` | ✅ | `aria-label="Exposed page main region"`, клик увеличил `Click count` до `1`, `Inspect elementHtml` вернул `<section class="d1-pageMain demo-page-main-page__frame">`. | — |
| `TC-INT-003` | Жизненный цикл (Mount / Unmount) | ✅ | После `Unmount PageMain` блок `#lifecycle` удалён (`false`), после `Mount PageMain` восстановлен (`true`) без предупреждений. | — |

### BND — Граничные случаи и устойчивость

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустой слот, узкий контейнер `280px`, многоязычный текст, длинное слово, XSS-строка | ✅ | Пустой блок рендерится с `innerHTML === ""`; в узком блоке `scrollWidth: 278 === clientWidth: 278` (0px переполнения); строка `<img src=x onerror=alert(1)>` отображена как текст (`<img>` в DOM отсутствует). | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Адаптивные отступы на `1440×900`, `768×1024`, `375×812` | ✅ | `1440×900` и `768×1024`: `paddingX=16px`, `paddingY=8px`, `rowGap=32px`, `scrollWidth === innerWidth`. `375×812`: `paddingX=12px`, `paddingY=8px`, `rowGap=24px`, `scrollWidth=375 === innerWidth=375` (0px горизонтального скролла). | ![TC-RSP-001](./screenshots/TC-RSP-001-chromium-375x812.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Семантика `<main>`, `aria-label` и изоляция от `<body class="d1-main">` | ✅ | Корневой тег `<main>`, `aria-label` прокидывается; `document.body` сохранил `display: block`, `paddingLeft: 0px`, `paddingTop: 0px` (коллизии с `.d1-main` нет). | — |

### LOG — Ошибки консоли, сети и гидрации

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль браузера и сетевые запросы на всех сценариях | ✅ | `consoleErrors: 0`, `consoleWarnings: 0`, `pageErrors: 0`, `failedRequests: 0`. | — |

---

## 3. Инженерный и UX-аудит

- **Изоляция стилей и токенов:** Переименование в `PageMain` / `.d1-pageMain` полностью исключило конфликт с корневым `.d1-main` на `<body>`, при этом наследование глобальных адаптивных токенов `--d1-layout-paddingX`, `--d1-layout-paddingY` и `--d1-layout-gapY` работает нативно (`16px / 32px` на `>=768px` и `12px / 24px` на `<768px`).
- **SSR и гидрация:** Страница в `@dxtmisha/demo` рендерится через Nitro SSR и гидрируется на клиенте без единого предупреждения о расхождении гидрации.
- **Производительность и стабильность:** Компонент не создаёт наблюдателей, таймеров или лишних обёрток; переполнение текста корректно ограничено.

## 4. Журнал активных дефектов и регрессий

Активных дефектов не обнаружено.
