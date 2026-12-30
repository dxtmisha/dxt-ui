# Отчёт о визуальном и функциональном тестировании: `D1SelectionCard` (`SelectionCard`)

## 1. Итоговая сводка

- **Тестируемый компонент:** `D1SelectionCard` ([D1SelectionCard.vue](../../../d1/src/components/Ui/SelectionCard/D1SelectionCard.vue))
- **Конструктор:** `SelectionCard` ([SelectionCard.ts](../../src/constructors/SelectionCard/SelectionCard.ts), [SelectionCardDesign.tsx](../../src/constructors/SelectionCard/SelectionCardDesign.tsx), [SelectionCardState.ts](../../src/constructors/SelectionCard/SelectionCardState.ts))
- **Стенд и URL:** `http://localhost:3000/component-selection-card` ([DemoSelectionCardPage.vue](../../../demo/src/pages/components/DemoSelectionCardPage.vue)) + Storybook ([D1SelectionCard.stories.ts](../../../d1/src/components/Ui/SelectionCard/D1SelectionCard.stories.ts))
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Дата и время прогона:** 2026-12-30 10:34–10:36 (+07:00)
- **Ревизия / сборка:** локальная сборка `@dxtmisha/constructor` + `@dxtmisha/d1` после пост-ревью исправлений (`52/52` Vitest-файлов, `331/331` тестов, `0` ошибок ESLint)
- **ОС и браузеры:**
  - macOS (Apple Silicon)
  - Встроенный браузер (Chromium / Blink) — полный прогон секций 1–5 (`1440×900` Light и Dark, `768×1024`, `375×812`, `320×568`), клавиатура (`Tab`, `ArrowDown`/`ArrowUp`, `Space`), DOM/ARIA и сетевые проверки
  - **Недоступные движки / среды:**
    - Бинарники Playwright Firefox (Gecko) и WebKit не установлены в локальном кэше машины, поэтому `TC-LOG-002` отмечен как ⏭️.
    - **Напоминание про iOS Simulator:** инструмент iOS Simulator (`xcrun simctl` с загруженным устройством) в текущей среде недоступен — нативная проверка Mobile Safari в iOS Simulator не выполнялась (проверены эмулированные мобильные вьюпорты `375×812` и `320×568`).

### Статистика покрытия

| Метрика | Значение |
|---|---|
| Всего тест-кейсов в спецификации | 16 |
| ✅ Пройдено полностью | 15 |
| ⚠️ Предупреждение | 0 |
| ⏭️ Пропущено (отсутствуют движки Firefox / WebKit) | 1 (`TC-LOG-002`) |
| ❌ Провалено (дефекты компонента) | 0 |
| Ошибки консоли / сеть ≥ 400 | 0 / 0 (`50/50` HTTP 200) |

---

## 2. Базовая матрица результатов

### VIS — Визуальное отображение и соответствие дизайн-системе

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Radio-группа и Checkbox-группа (`multiple` с CSS-галочкой `✓`) | ✅ | Chromium `1440×900` Light: выбранная radio-карточка (`Express courier`) имеет круглый индикатор с точкой, бейдж `Fast` и акцентный контур; выбранные `multiple`-карточки (`Gift wrapping`, `Printed greeting card`) показывают чёткую белую CSS-галочку `✓` внутри скруглённого квадрата. | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png) |
| `TC-VIS-002` | `indicatorPosition="end"`, `indicatorHide`, `horizontal`, `compact`, `invalid` | ✅ | `indicatorPosition="end"` переносит индикатор строго вправо при сохранении LTR-порядка текста и `meta`; `indicatorHide` скрывает индикатор; `invalid` отображает красную рамку и красную подпись ошибки. | — |
| `TC-VIS-003` | Размеры `sm`/`md`/`lg`, `roundedFull` и палитры `emerald`/`amber`/`red` | ✅ | Все 6 карточек с `:value="true"` рендерятся выбранными; у `size="lg roundedFull"` индикатор выровнен по заголовку, углы мягко скруглены (`24px`), палитры перекрашивают рамку, заливку и индикатор. | — |
| `TC-VIS-004` | Тёмная тема (`.d1-dark`) | ✅ | Chromium `1440×900` Dark (`.d1-dark`): чёткий контраст выбранных и невыбранных карточек, тёмная галочка `✓` на светло-синем/цветном квадрате индикатора, видимый `invalid` (кораллово-красный), RTL и структурированный `skeleton`. | ![TC-VIS-004](./screenshots/TC-VIS-004-chromium-dark-1440x900.png) |
| `TC-VIS-005` | Состояния `disabled`, `readonly`, `RTL` и `skeleton` | ✅ | `Disabled card` приглушён; `Readonly selected` сохраняет вид выбранной карточки; арабский `RTL` (`توصيل سريع`) выровнен справа налево с индикатором справа; `Skeleton` рендерит структурированные заглушки. | — |

### INT — Функциональное поведение и цепочки взаимодействий

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Переключение Radio-группы (`v-model:selected`) и `Event log` | ✅ | Клики `Store pickup` → `Parcel locker` обновили `Selected delivery: courier → pickup → locker` и записали оба события `change` с `selected=true`. | — |
| `TC-INT-002` | Checkbox-группа (`multiple`) и автономный `v-model` | ✅ | `Printed greeting card` → `addons=[gift, card]`; снятие `Gift wrapping` → `addons=[card]`; двойной клик по `Leave at door` → `standalone=true → false`. | — |
| `TC-INT-003` | Блокировка мутаций в `disabled` и `readonly` | ✅ | Клики по `Disabled card` и `Readonly selected` оставили состояния неизменными (`false` / `true`) без событий `change`. | — |
| `TC-INT-004` | Программное API `expose` (`toggle`, `focus`, `isSelected`) | ✅ | `toggle()` → `true`, `isSelected()` → `true`, `focus()` сфокусировал `<input>` (`input:focus = 1`), повторный `toggle()` → `false`. | — |

### BND — Граничные случаи и устойчивость

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Интерактивность `indicatorHide` и сохранение красной рамки у выбранной `invalid` | ✅ | Обе карточки перешли в `checked=true`; у `Required selection` сохранились `aria-invalid="true"`, красная рамка ошибки и красная подпись (фикс каскада `&:not(.d1-selectionCard--invalid)` подтверждён). | — |

### RSP — Адаптивность и мобильное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Мобильный рефлоу `375×812` и `320×568` | ✅ | На `375×812` (`body=360px, maxCardRight=348px`, карточки `336px`) и `320×568` (`body=305px, maxCardRight=293px`, карточки `281px`) заголовки, бейдж `Fast`, `meta` и описания переносятся чисто без наложений и с `0px` горизонтального переполнения. | ![TC-RSP-001](./screenshots/TC-RSP-001-chromium-375x812.png) |
| `TC-RSP-002` | Планшетный вьюпорт `768×1024` | ✅ | `body=753px, main=721px, maxCardRight=737px` (`0px` overflow); секции 4 и 5 выстроены в ровные 3-колоночные ряды. | — |

### A11Y — Доступность (WCAG 2.2 AA & WAI-ARIA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | Нативные `<input type="radio|checkbox">` и ARIA-состояния | ✅ | Секция 1 содержит 3 нативных `<input type="radio" name="delivery">`, секция 2 — `<input type="checkbox">`, `invalid` — `aria-invalid="true"`, `disabled` — нативный `disabled`, `readonly` — `aria-readonly="true"` без `disabled`. | — |
| `TC-A11Y-002` | Клавиатура (`Tab`, `ArrowDown`/`ArrowUp`, `Space`) и `:focus-visible` | ✅ | `Tab` сфокусировал radio с видимым внешним кольцом (`outline-offset: 2px`), `ArrowDown`/`ArrowUp` переключили `courier ↔ pickup`, `Tab` + `Space` в секции 2 переключил `Gift wrapping` (`addons=[card, gift]`). | — |

### LOG — Консоль, сеть, события и кросс-браузерность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Чистота консоли и сетевых запросов | ✅ | `0` ошибок консоли / `pageerror`, `0` сетевых ошибок (`50/50` запросов HTTP `200`). | — |
| `TC-LOG-002` | Кросс-браузерный прогон (Firefox / WebKit) | ⏭️ | Бинарники Playwright Firefox и WebKit не установлены в локальном кэше машины. | — |

---

## 3. Инженерный и UX-аудит

- **Нативная семантика и три режима выбора:** Использование скрытых нативных `<input type="radio|checkbox">` внутри `<label>` обеспечивает стандартную работу стрелок, `Space`, автофокуса и скринридеров из коробки.
- **Визуальная консистентность состояний:** Разделение круглой радио-точки и CSS-галочки `✓` в `multiple`, фикс приоритета `invalid` над `selected` (`&:not(.d1-selectionCard--invalid)`) и внешний `:focus-visible` с `outline-offset: 2px` обеспечивают безошибочное визуальное распознавание в обеих темах.
- **Незначительное наблюдение UX:** У `Disabled card` в Light/Dark темах нейтральная рамка имеет деликатный контраст с приглушённой заливкой фона (соответствует системе токенов disabled D1 и не нарушает читаемость).

## 4. Журнал активных ошибок и регрессий

Активных ошибок компонента `D1SelectionCard` / `SelectionCard` не обнаружено (`0` открытых дефектов).
