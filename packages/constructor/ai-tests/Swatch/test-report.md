# Отчёт о визуальном и функциональном тестировании: `D1Swatch` (`Swatch`)

## 1. Итоговая сводка

- **Тестируемый компонент:** `D1Swatch` ([D1Swatch.vue](../../../d1/src/components/Ui/Swatch/D1Swatch.vue))
- **Конструктор:** `Swatch` ([Swatch.ts](../../src/constructors/Swatch/Swatch.ts), [SwatchDesign.tsx](../../src/constructors/Swatch/SwatchDesign.tsx), [SwatchState.ts](../../src/constructors/Swatch/SwatchState.ts))
- **Стенд и URL:** `http://localhost:3000/component-swatch` ([DemoSwatchPage.vue](../../../demo/src/pages/components/DemoSwatchPage.vue)) + Storybook ([D1Swatch.stories.ts](../../../d1/src/components/Ui/Swatch/D1Swatch.stories.ts))
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Дата и время прогона:** 2026-12-30 10:39–10:42 (+07:00)
- **Ревизия / сборка:** локальная сборка `@dxtmisha/constructor` + `@dxtmisha/d1` после пост-ревью исправлений (`52/52` Vitest-файлов, `331/331` тестов, `0` ошибок ESLint)
- **ОС и браузеры:**
  - macOS (Apple Silicon)
  - Встроенный браузер (Chromium / Blink) — полный прогон секций 1–4 (`1440×900` Light и Dark, `768×1024`, `375×812`, `320×568`), клавиатура (`Tab`, `ArrowRight`, `Home`, `End`), DOM/ARIA и сетевые проверки
  - **Недоступные движки / среды:**
    - Бинарники Playwright Firefox (Gecko) и WebKit не установлены в локальном кэше машины, поэтому `TC-LOG-002` отмечен как ⏭️.
    - **Напоминание про iOS Simulator:** инструмент iOS Simulator (`xcrun simctl` с загруженным устройством) в текущей среде недоступен — нативная проверка Mobile Safari в iOS Simulator не выполнялась (проверены эмулированные мобильные вьюпорты `375×812` и `320×568`).

### Статистика покрытия

| Метрика | Значение |
|---|---|
| Всего тест-кейсов в спецификации | 15 |
| ✅ Пройдено полностью | 14 |
| ⚠️ Предупреждение | 0 |
| ⏭️ Пропущено (отсутствуют движки Firefox / WebKit) | 1 (`TC-LOG-002`) |
| ❌ Провалено (дефекты компонента) | 0 |
| Ошибки консоли / сеть ≥ 400 | 0 / 0 (`50/50` HTTP 200) |

---

## 2. Базовая матрица результатов

### VIS — Визуальное отображение и соответствие дизайн-системе

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Формы (`circle`, `rounded`, `square`, `pill`), duotone, `outOfStock` и `0px` layout shift | ✅ | Chromium `1440×900` Light: диагональный сплит (`Ocean / Sand`), зачёркивание (`Terracotta`, `2 kg`), двухстрочный пилл `500 g / Popular` (`68.01×40px`) без обрезки; при переключении `500 g → 1 kg` смещение всех 5 элементов ровно `dx=0, dy=0, dw=0, dh=0`; на светлом `Chalk Cream` (`#f5f0e6`) тёмный бейдж галочки чётко виден. | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png) |
| `TC-VIS-002` | Размеры `sm`, `md`, `lg` и палитра `emerald` | ✅ | Точное масштабирование образца и бейджа галочки: `sm` (`28×28` / `16×16px`), `md` (`36×36` / `20×20px`), `lg` (`44×44` / `24×24px`) с зелёной акцентной обводкой `emerald`. | — |
| `TC-VIS-003` | Тёмная тема (`.d1-dark`) | ✅ | Chromium `1440×900` Dark (`.d1-dark`): контрастный бейдж галочки на светлых (`Chalk Cream`) и тёмных (`Charcoal`, `Forest Green`) образцах, видимый контур `Charcoal`, читаемые `2 kg` (`outOfStock`) и `5 kg` (`disabled`) без двойного падения непрозрачности, чёткий `skeleton`. | ![TC-VIS-003](./screenshots/TC-VIS-003-chromium-dark-1440x900.png) |
| `TC-VIS-004` | `wrap=false`, `disabled`, `readonly`, `RTL` и `skeleton` | ✅ | В `wrap=false` (`226×65px`) кольца выбора и фокуса не обрезаются сверху/снизу; `disabled` приглушён; `readonly` сохраняет полную яркость; арабский `RTL` (`اللون · أخضر غابة`) идёт справа налево; `Skeleton` рендерит полосы заголовка и 3 круглые заглушки. | — |

### INT — Функциональное поведение и цепочки взаимодействий

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Выбор в секции 1, блокировка `outOfStock` / `disabled` и `Event log` | ✅ | `Chalk Cream` и `Ocean / Sand` синхронно обновили все связанные цветовые блоки и `Event log`; клики по `Terracotta` (`outOfStock`) и `5 kg` (`disabled`) заблокированы; `1 kg` выбрался с `0px` сдвигом. | — |
| `TC-INT-002` | `multiple`, `allowEmpty`, `allowOutOfStockClick`, `selectedLabelShow=false` | ✅ | `multiple`: `+1 kg` / `-250 g` → `["500g","1kg"]`; `allowEmpty`: повторный клик снял выбор → `undefined`; `allowOutOfStockClick`: разрешил выбрать зачёркнутый `Terracotta` без вывода выбранной подписи в заголовке. | — |
| `TC-INT-003` | Программное API `expose` (`select`, `getValue`, `clear`) и изоляция | ✅ | `select('charcoal') → charcoal`, `getValue() → charcoal`, `clear() → undefined`, `getValue() → undefined`; выбор в секции 1 при этом остался изолирован (`Ocean / Sand`). | — |
| `TC-INT-004` | Блокировка изменений в `disabled` и `readonly` | ✅ | Попытки выбора `Chalk Cream` в блоках `disabled` и `readonly` не изменили `Forest Green` и не вызвали `change`. | — |

### BND — Граничные случаи и устойчивость

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Внутренний горизонтальный скролл `wrap=false` и `RTL` | ✅ | Список `wrap=false` (`234px`) прокручивает 5 пиллов внутри собственного контейнера без скролла страницы; `RTL` (`dir="rtl"`) отображает арабские метки в правильном порядке. | — |

### RSP — Адаптивность и мобильное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Мобильный рефлоу `375×812` и `320×568` | ✅ | На `375×812` (`body=360px, main=336px`) и `320×568` (`body=305px, main=281px`) блоки с `wrap=true` аккуратно переносят 5-й пилл на вторую строку, `wrap=false` ограничен контейнером и скроллится внутри себя, `0px` горизонтального переполнения. | ![TC-RSP-001](./screenshots/TC-RSP-001-chromium-375x812.png) |
| `TC-RSP-002` | Планшетный вьюпорт `768×1024` | ✅ | `body=753px, main=721px` (`0px` overflow); секции чисто распределяются по 2–3 колонкам. | — |

### A11Y — Доступность (WCAG 2.2 AA & WAI-ARIA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | Роли `radiogroup`/`radio` vs `group`, roving `tabindex`, `aria-readonly` | ✅ | Во всех 13 активных `radiogroup` ровно один `tabindex="0"`, остальные `-1`, и **`aria-readonly` отсутствует** (исправление `AriaStaticInclude.readonly(Boolean(...))` подтверждено вживую); в `multiple` используется `role="group"` + `aria-pressed`; в `readonly` на контейнере `aria-readonly="true"`, на кнопках `aria-disabled="true"` без нативного `disabled`. | — |
| `TC-A11Y-002` | Клавиатурная навигация (`Tab`, `ArrowRight`, `Home`, `End`) и различимый `:focus-visible` | ✅ | На выбранном `Ocean / Sand` виден отдельный внешний `:focus-visible` контур с зазором от внутренней рамки выбора; `ArrowRight` пропустил `Terracotta` (`outOfStock`) и выбрал `Charcoal`; `Home` → `Forest Green`, `End` → `Charcoal`. | — |

### LOG — Консоль, сеть, события и кросс-браузерность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Чистота консоли и сетевых запросов | ✅ | `0` ошибок консоли / `pageerror`, `0` сетевых ошибок (`50/50` запросов HTTP `200`). | — |
| `TC-LOG-002` | Кросс-браузерный прогон (Firefox / WebKit) | ⏭️ | Бинарники Playwright Firefox и WebKit не установлены в локальном кэше машины. | — |

---

## 3. Инженерный и UX-аудит

- **Стабильность раскладки (`0px` CLS):** Перенос выделенной рамки `2px` на псевдоэлемент `::after` полностью устранил «подпрыгивание» соседних пиллов при выборе (`dx=0, dy=0, dw=0, dh=0`).
- **Контраст и доступность:** Контрастный бейдж галочки (`inverseSurface`/`inverseOnSurface`) гарантирует видимость выбора на любых пользовательских цветах от `#ffffff` до `#1f2937` в обеих темах; roving `tabindex` (переведённый на `O(n)` `computed`), пропуск `outOfStock` стрелками и исправленный `aria-readonly` соответствуют WAI-ARIA APG `radiogroup`.

## 4. Журнал активных ошибок и регрессий

Активных ошибок компонента `D1Swatch` / `Swatch` не обнаружено (`0` открытых дефектов).
