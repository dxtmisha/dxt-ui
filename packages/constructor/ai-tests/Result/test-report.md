# Отчёт о визуальном и функциональном тестировании: `D1Result` (`Result`)

## 1. Итоговая сводка

- **Тестируемый компонент:** `D1Result` ([D1Result.vue](../../../d1/src/components/Ui/Result/D1Result.vue))
- **Конструктор:** `Result` ([Result.ts](../../src/constructors/Result/Result.ts), [ResultDesign.tsx](../../src/constructors/Result/ResultDesign.tsx), [ResultInclude.ts](../../src/constructors/Result/ResultInclude.ts))
- **Стенд и URL:** `http://localhost:3000/component-result` ([DemoResultPage.vue](../../../demo/src/pages/components/DemoResultPage.vue)) + Storybook ([D1Result.stories.ts](../../../d1/src/components/Ui/Result/D1Result.stories.ts))
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Дата и время прогона:** 2026-12-30 10:35–10:37 (+07:00)
- **Ревизия / сборка:** локальная сборка `@dxtmisha/constructor` + `@dxtmisha/d1` после пост-ревью исправлений (`52/52` Vitest-файлов, `331/331` тестов, `0` ошибок ESLint)
- **ОС и браузеры:**
  - macOS (Apple Silicon)
  - Встроенный браузер (Chromium / Blink) — полный прогон секций 1–5 (`1440×900` Light и Dark, `768×1024`, `375×812`, `320×568`), клавиатура (`Tab`, `Enter`), DOM/ARIA и сетевые проверки
  - **Недоступные движки / среды:**
    - Бинарники Playwright Firefox (Gecko) и WebKit не установлены в локальном кэше машины, поэтому `TC-LOG-002` отмечен как ⏭️.
    - **Напоминание про iOS Simulator:** инструмент iOS Simulator (`xcrun simctl` с загруженным устройством) в текущей среде недоступен — нативная проверка Mobile Safari в iOS Simulator не выполнялась (проверены эмулированные мобильные вьюпорты `375×812` и `320×568`).

### Статистика покрытия

| Метрика | Значение |
|---|---|
| Всего тест-кейсов в спецификации | 14 |
| ✅ Пройдено полностью | 13 |
| ⚠️ Предупреждение | 0 |
| ⏭️ Пропущено (отсутствуют движки Firefox / WebKit) | 1 (`TC-LOG-002`) |
| ❌ Провалено (дефекты компонента) | 0 |
| Ошибки консоли / сеть ≥ 400 | 0 / 0 (`50/50` HTTP 200) |

---

## 2. Базовая матрица результатов

### VIS — Визуальное отображение и соответствие дизайн-системе

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Все 5 семантических статусов (`success`, `error`, `warning`, `info`, `empty`) | ✅ | Chromium `1440×900` Light: все 5 карточек (`304.25×246px`) отображают корректные иконки (`check_circle`, `error`, `warning`, `info`, `inbox`), цвета, подзаголовки, описания и кнопки без двойных рамок (`hasNestedBorder: false`). | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png) |
| `TC-VIS-002` | Размеры `sm`, `md`, `lg` | ✅ | Чёткое прогрессивное масштабирование высоты карточек, иконок и шрифтов: `sm` (`166px`), `md` (`194px`), `lg` (`222px`). | — |
| `TC-VIS-003` | Композиция чека (`#default` + `D1Descriptions` + `#actions`) | ✅ | `#default` (`D1Descriptions`, `520×86px`) отцентрирован идеально (`372.5px` поля с обеих сторон), заголовок `#label` не дублирует содержимое `#default`, зазор между `Track delivery` и `Continue shopping` ровно `8px`. | — |
| `TC-VIS-004` | Слоты `#icon` (`purple`), `#image` (SVG), `RTL` и структурированный `skeleton` | ✅ | `palette="purple"` окрашивает круглую иконку; SVG-корзина (`88×88px`) центрирована в `#image` с дельтой `0px` без выпадения из потока; арабский RTL (`تم تأكيد الطلب`) и `Skeleton` (круг + 3 текстовые полосы) отображаются чисто. | — |
| `TC-VIS-005` | Тёмная тема (`.d1-dark`) | ✅ | Chromium `1440×900` Dark (`.d1-dark`): высокий контраст всех 5 статусов, чека с `D1Descriptions`, фиолетовой иконки, SVG-корзины, RTL и структурированного скелетона. | ![TC-VIS-005](./screenshots/TC-VIS-005-chromium-dark-1440x900.png) |

### INT — Функциональное поведение и цепочки взаимодействий

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Клики по кнопкам действий и `Action log` | ✅ | Последовательные клики по `Continue`, `Retry`, `Track delivery`, `Continue shopping` точно записали `Continue shopping \| Track delivery \| error clicked \| success clicked`. | — |
| `TC-INT-002` | Интерактивный переключатель статусов, размеров, `compact`, `bordered`, `skeleton` | ✅ | Переключение `success → error → warning → info → empty`, `Size: md → lg (314px) → sm (250px) → md (282px)`, `Compact: true (234px)`, `Bordered: false (280px)`, `Skeleton: true → false` и клик `Primary action` (`interactive:success`) отработали синхронно. | — |

### BND — Граничные случаи и устойчивость

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | `RTL` и перенос неразрывного токена `CARD_INSUFFICIENT_FUNDS` | ✅ | На ширине `320×568` длинный подзаголовок `Error code: CARD_INSUFFICIENT_FUNDS` чисто перенёсся на 2 строки (`247×40px`) без выхода за пределы карточки `281px`. | — |

### RSP — Адаптивность и мобильное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Мобильный рефлоу `375×812` и `320×568` | ✅ | На `375×812` (`body=360px, maxRight=348px`) и `320×568` (`body=305px, maxRight=293px`) карточки выстраиваются в 1 колонку, кнопки в секции 3 переносятся вертикально с `8px` зазором, `0px` горизонтального переполнения. | ![TC-RSP-001](./screenshots/TC-RSP-001-chromium-375x812.png) |
| `TC-RSP-002` | Планшетный вьюпорт `768×1024` | ✅ | `body=753px, main=721px, maxRight=737px` (`0px` overflow); сетки секций 1 и 4 образуют 2 ровные колонки по `353px` с зазором `16px`. | — |

### A11Y — Доступность (WCAG 2.2 AA & WAI-ARIA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | Live-regions (`role="alert"` vs `role="status"`), `aria-labelledby`, `aria-describedby` | ✅ | Карточка `error`: `role="alert"`, `aria-live="assertive"`, `aria-atomic="true"`, валидные `aria-labelledby`/`aria-describedby`; `success`: `role="status"`, `aria-live="polite"`, `aria-atomic="true"`; декоративные иконки имеют `aria-hidden="true"`. | — |
| `TC-A11Y-002` | Клавиатурная навигация (`Tab`, `Enter`) | ✅ | Переход `Tab` на кнопку `Primary action` показал чёткий синий `:focus-visible` контур (`button:focus-visible = 1`), `Enter` выполнил действие и обновил `Action log`. | — |

### LOG — Консоль, сеть, события и кросс-браузерность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Чистота консоли и сетевых запросов | ✅ | `0` ошибок консоли / `pageerror`, `0` сетевых ошибок (`50/50` запросов HTTP `200`). | — |
| `TC-LOG-002` | Кросс-браузерный прогон (Firefox / WebKit) | ⏭️ | Бинарники Playwright Firefox и WebKit не установлены в локальном кэше машины. | — |

---

## 3. Инженерный и UX-аудит

- **Контракт слотов и композиция:** Разделение `LabelAlternativeSlots` (`#label`) и `#default` полностью исключило двойной рендер, а ограничение `#extra` до `520px` + `8px` зазор между кнопками делают экраны подтверждения заказа и чека визуально сбалансированными как на `1440px`, так и на `320px`.
- **Доступность live-областей:** Разграничение `role="alert"` / `aria-live="assertive"` строго для `status="error"` и `role="status"` / `aria-live="polite"` для остальных статусов соответствует рекомендациям WCAG 2.2 AA и WAI-ARIA APG.
- **Скелетон:** Поэлементное состояние загрузки (круглая иконка + 3 строки + кнопка) точно повторяет геометрию готового компонента без CLS-скачков.

## 4. Журнал активных ошибок и регрессий

Активных ошибок компонента `D1Result` / `Result` не обнаружено (`0` открытых дефектов).
