# Test Report: `D1Input` (`Input`)

## 1. Executive Summary

- **Компонент:** `D1Input` (`packages/d1/src/components/Ui/Input`) → конструктор `@dxtmisha/constructor` (`packages/constructor/src/constructors/Input`)
- **URL стенда:** `http://localhost:3001/component-input` (`packages/demo/src/pages/components/DemoInputPage.vue`)
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Ревизия приложения:** `b1ccbf36d` + незакоммиченные изменения синхронизации `toFocus(): void` и отчёты ревью `Input`
- **Дата прогона:** 2026-12-22 (UTC+7; повторная проверка `toFocus()` — 2026-12-21T17:50:24Z / 2026-12-22T00:50:24+07:00)
- **Окружение:** Chromium (встроенный browser subagent), macOS, `deviceScaleFactor`: 1, Light/Dark (`html.d1-dark`), LTR/RTL (`html[dir="rtl"]`), локаль стенда `en-US` / `ru-RU` (отдельные примеры), без авторизации и без backend-запросов (локальные `ref`-модели).
- **Покрытие матрицы браузеров:** выполнен полный набор сценариев в **Chromium**; Firefox, WebKit и нативные мобильные браузеры в этом прогоне не запускались.
- **Сводка результатов (`14` сценариев):**
  - ✅ Passed: **9** (`TC-VIS-002`, `TC-INT-001`, `TC-INT-002`, `TC-INT-004`, `TC-INT-005`, `TC-RSP-001`, `TC-RSP-002`, `TC-RSP-003`, `TC-LOG-001`)
  - ❌ Failed: **2** (`TC-VIS-003`, `TC-BND-001`)
  - ⚠️ Warning / Partial: **3** (`TC-VIS-001`, `TC-INT-003`, `TC-A11Y-001`)
  - ⏭️ Skipped / Blocked: **0**
- **Ключевые подтверждённые проблемы:**
  1. **`TC-VIS-003` (P1, критический, RTL):** кнопка очистки `×` перекрывает текст ввода во всех проверенных `appearance` и размерах; сломана верхняя рамка/вырез под label (двойные скруглённые углы); стрелка кнопки `Back` обрезается у правого края; в `Forced isValue` и `Custom Width (240px)` текст обрезается слева.
  2. **`TC-BND-001` (P1, критический, числовые граничные значения):** `Negative Number` (`:value="-42"`) отображает `"42"` (знак минус потерян); `Decimal Number` (`:value="3.14"`) отображает `"3"` с ошибкой валидации `Введите допустимое значение. Ближайшие допустимые значения: 3 и 4.` (`aria-invalid="true"`).
  3. **Визуальные предупреждения `TC-VIS-001` (LTR):** в `Leading & Trailing Slots` слот `[Lead:ui-10368]` перекрывает текст `"Slot content"`; в `Prop Prefix, Suffix & Caption` значение слипается с `caption` (`exampleProp caption`) и суффикс `.com` обрезается; в `With Caption Slot` текст слипается с `caption` (`Input valueNote`); в `Filled` очень малый зазор между label и значением.
  4. **Локализация `TC-INT-003`:** примеры `ru-RU` (`Formatted (ru-RU, 3 decimals)` и `Currency RUB (ru-RU)`) отображают разделители в формате US (`"987,654.321"` и `"RUB\u00a04,990.00"`).
- **Новый контракт `toFocus()`:** подтверждён отдельным свежим прогоном в `TC-INT-004` — кнопка подписана `toFocus()`, после клика `Expose Output: focused=true`, фокус и видимый синий focus ring устанавливаются на `<input id="ui-10388" type="text">` (`Exposed Target*`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR desktop rendering (`1440×900`) | ⚠️ | Базовые `Classic`, `Outlined`, `Tonal`, `Boxed`, `Basic`, размеры `sm`/`md`/`lg` читаемы, но выявлены дефекты вёрстки: в `Filled` label `Filled` почти вплотную прилегает к значению; `Custom Width (240...` и `Placeholder with isVal` усекаются (во втором случае жёсткая обрезка без ellipsis); `Tonal`, `Boxed`, `Basic` рендерятся без видимого label; в `Prefix, Suffix, Caption Props & Slots` (видно на скриншоте `TC-INT-004`) `[Lead:ui-10368]` перекрывает `"Slot content"`, `Prop Prefix, Suffix & Caption` склеивает `exampleProp caption` и обрезает `.com`, `With Caption Slot` склеивает `Input valueNote` без зазора. | ![TC-VIS-001](./screenshots/TC-VIS-001-desktop-light-ltr.png) |
| `TC-VIS-002` | Dark theme (`html.d1-dark`) | ✅ | Контраст меток, рамок, значений и иконок в тёмной теме достаточный и читаемый. Те же особенности отступа label в `Filled` и усечения `Custom Width`/`Forced isValue`, что и в светлой теме (`TC-VIS-001`). | ![TC-VIS-002](./screenshots/TC-VIS-002-desktop-dark-ltr.png) |
| `TC-VIS-003` | RTL mode (`html[dir="rtl"]`) | ❌ | Кнопка очистки `×` перекрывает первый символ значения во всех видимых `appearance` и размерах (`Tonal`, `Outlined`, `Filled`, `Classic`, `Block Width`, `Custom Width`, `Basic`, `Boxed`, `Field Palette Blue`, `Large`, `Medium`, `Small`). Верхняя рамка и скругления сломаны (виден двойной вырез/ступенька у `Classic`, `Outlined`, `Boxed`, `Forced isValue`, `Sizes`). Стрелка кнопки `Back` обрезается у правого края кнопки. Текст `Forced isValue` (`aceholder with isValue`) и label `Custom Width` (`...tom Width (240px)`) обрезаются слева; точка в конце LTR-описания переносится влево. | ![TC-VIS-003](./screenshots/TC-VIS-003-desktop-light-rtl.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Text `v-model` controls, clear, reset | ✅ | Кнопки `Set Sample`, `Clear`, `Reset` корректно синхронизируют значение поля и `DemoValue`. | - |
| `TC-INT-002` | Password visibility toggle | ✅ | Двойной клик по иконке глаза переключает `type` по цепочке `password → text → password` и меняет `aria-label` (`Show`/`Hide`). | - |
| `TC-INT-003` | Numeric arrows, currency, masks, validation, states | ⚠️ | Числовые стрелки (`+`/`-`), маски, валидация и динамические переключатели (`disabled`, `readonly`, `loading`, `skeleton`, `focus`, `selected`, `warning`) работают корректно. На скриншоте видны `isDynamicDisabled: true`, `isDynamicReadonly: true`, `isDynamicLoading: true` и спиннер справа. **Предупреждение:** `Formatted (ru-RU, 3 decimals)` (`id="ui-10134"`) отображает `"987,654.321"` (модель `"Value: · 987654.321"`), `Currency RUB (ru-RU)` (`id="ui-10152"`) отображает `"RUB\u00a04,990.00"` (модель `"Value: · 4990"`) — разделители в формате US вместо ожидаемых `ru-RU`. | ![TC-INT-003](./screenshots/TC-INT-003-dynamic-toggles.png) |
| `TC-INT-004` | Exposed API (`Read Values`, `setValue`, `clear`, `toFocus`) | ✅ | Проверены `Read Values`, `setValue('Preset Value')`, `clear()`. На свежем прогоне после ренейма подтверждена кнопка `toFocus()` (`count=1`): после клика `Expose Output: focused=true`, фокус и видимый фокус-контур установлены на `<input id="ui-10388" type="text">` (`Exposed Target*`, значение `"Initial"`, `[active]`). | ![TC-INT-004](./screenshots/TC-INT-004-exposed-api-toFocus.png) |
| `TC-INT-005` | Form integration, events, lifecycle mount/unmount | ✅ | Форма блокирует ввод `< 3` символов и отправляет при `>= 3`; события `focus`/`blur`/`input`/`change`/`update:*` фиксируются в `Event Tracker`; `Toggle Mount` корректно размонтирует и монтирует поле. | - |

### BND — Граничные случаи

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Empty, whitespace, `0`, negative, decimal, long text, Unicode, XSS, narrow `240px` | ❌ | Пустые/пробельные строки, `null`, `0`, длинный текст, Unicode (`Привет / Học tiếng Việt`), экранированный XSS (`<img src=x onerror=alert(1)>`, `img=0`) и узкий контейнер `240px` (`Narrow Container Unbroken`) отображаются без переполнения. **Критические дефекты:** `Negative Number` (`id="ui-10441"`, `type="text"`, `:value="-42"`) отображает `"42"` (`aria-invalid=null`, знак минус потерян); `Decimal Number` (`id="ui-10445"`, `type="text"`, `:value="3.14"`) отображает `"3"` с `aria-invalid="true"` и ошибкой `Введите допустимое значение. Ближайшие допустимые значения: 3 и 4.`. | ![TC-BND-001-neg-dec](./screenshots/TC-BND-001-neg-dec.png) ![TC-BND-001-narrow](./screenshots/TC-BND-001-boundary-narrow-240px.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Tablet `768×1024` | ✅ | Карточки перестраиваются в 2 колонки, горизонтальное переполнение отсутствует (`overflowPx === 0`). | ![TC-RSP-001](./screenshots/TC-RSP-001-tablet-768x1024.png) |
| `TC-RSP-002` | Mobile `375×812` | ✅ | Перестроение в 1 колонку без горизонтального переполнения (`overflowPx === 0`). | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-375x812.png) |
| `TC-RSP-003` | Narrow mobile `320×568` | ✅ | Читаемый одноколоночный макет без горизонтального переполнения (`overflowPx === 0`). | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-320x568.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Accessible names, `label`/`for`, `aria-label`, Tab focus | ⚠️ | Из `96` полей `78` имеют `id` и связанный `<label for>`. Для `Tonal`, `Boxed`, `Basic` видимый label отсутствует (в DOM у `<label for>` только текст иконки `"close_small"`). Высота `Small (sm)` составляет `32px` (ниже целевого `44px` для touch-контролов, хотя выше минимума WCAG 2.2 AA `24px` SC 2.5.8). | - |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Console and network health | ✅ | Свежая загрузка `http://localhost:3001/component-input` вернула HTTP `200`; `50` сетевых запросов, `0` ответов со статусом `>= 400`, `0` ошибок консоли в HUD браузера (предупреждения консоли отдельно HUD не выводит). Во время промежуточного перезапуска Vite HMR (00:47:39) был кратковременный `ERR_CONNECTION_REFUSED`, после чего повторная проверка прошла чисто. | - |

---

## 3. Engineering and UX Audit

1. **Критичная поломка RTL (`Field` / `Input` / `DemoLinkBlack`):** затрагивает не один `Input`, а почти все варианты `Field` в `dir="rtl"` — кнопка очистки `×` налезает на текст, рамка/вырез `outline` зеркалится некорректно, стрелка кнопки `Back` обрезается. Требуется аудит SCSS-правил с физическими `left`/`right` и RTL-миксинов (`dirLeft`/`dirRight`/`inset`) в `Field`, `FieldLabel` и `Button`/`DemoLinkBlack`.
2. **Числовые значения `-42` и `3.14` (`type="number"`):** оба поля рендерятся как `<input type="text">` (признак работы маски/форматера). Потеря минуса и усечение дробной части до `3` с ошибкой шага указывают на конфликт `Mask` / числового типа с отрицательными и дробными числами (**гипотеза** — требуется проверка кода `FieldTypeInclude` / `Mask`).
3. **Зазоры и наложение `prefix` / `suffix` / `caption` / `leading`:** на скриншоте `TC-INT-004` зафиксированы 3 визуальных дефекта в `Prefix, Suffix, Caption Props & Slots` (см. `TC-VIS-001`):
   - `[Lead:ui-10368]` в `Leading & Trailing Slots` перекрывает значение `"Slot content"` (вероятно, фиксированный padding под иконку вместо динамической ширины слота — **гипотеза**).
   - `Prop Prefix, Suffix & Caption` отображает `exampleProp caption` без зазора и обрезает `.com`.
   - `With Caption Slot` отображает `Input valueNote` без зазора между значением и `caption`.
4. **Локализация `number-format` и `currency` (`ru-RU`):** при явном `language="ru-RU"` оба поля форматируют числа в стиле `en-US` (`987,654.321`, `RUB 4,990.00`). Требуется проверить передачу `language` в `Mask` / `GeoIntl` (**гипотеза**).
5. **Оформление демо (`TC-VIS-001`):** в `Appearances & Layout` карточки имеют узкую ширину в 4-колоночной сетке (`Block Width` ограничен карточкой, `Custom Width (240px)` и `Forced isValue` обрезаются). Это частично особенность стенда, но обрезка `Placeholder with isVal` без ellipsis и плотный отступ label в `Filled` относятся к стилям компонента/токенам.
6. **Ограничения покрытия:** кроссбраузерный прогон (Firefox, WebKit, реальные мобильные устройства), автоматический axe-скан и измерение контраста/Core Web Vitals не выполнялись.

---

## 4. Active Failure and Regression Log

### [FAIL-001] `TC-VIS-003` — Поломка вёрстки `D1Input` и кнопки `Back` в режиме RTL

- **Приоритет / Серьёзность:** P1 / Critical
- **Дата:** 2026-12-22
- **Окружение:** Chromium, `1440×900`, Light, `html[dir="rtl"]`, `http://localhost:3001/component-input`
- **Шаги воспроизведения:**
  1. Открыть `http://localhost:3001/component-input`.
  2. Нажать глобальный переключатель `Direction: LTR` → `Direction: RTL`.
  3. Осмотреть блок `Appearances & Layout`, `Sizes & Alignments` и кнопку `Back`.
- **Ожидаемое поведение:** логичное зеркалирование иконок, кнопки очистки, рамки с вырезом под label и кнопки `Back` без перекрытий и обрезки.
- **Фактическое поведение:** `×` перекрывает первый символ значения во всех видимых `appearance` и размерах; верхняя рамка имеет сломанный двойной вырез/ступеньку; стрелка кнопки `Back` обрезается у правого края; `Forced isValue` и `Custom Width` обрезаются слева.
- **Влияние:** компонент непригоден к использованию в RTL-локализациях.
- **Доказательство:** ![TC-VIS-003](./screenshots/TC-VIS-003-desktop-light-rtl.png)
- **Причина:** не подтверждена (гипотеза: физические свойства `left`/`right`, `padding-left`/`padding-right` или позиционирование `FieldLabel` / `cancel` / `icon-dir` в SCSS `Field`/`Input`/`Button`).
- **Рекомендуемое исправление:** проверить SCSS в `packages/constructor/src/constructors/Field/`, `packages/constructor/src/constructors/Input/` и `packages/demo/src/components/DemoLinkBlack.vue`, заменить физические смещения/скругления на RTL-aware миксины `@dxtmisha/styles`.
- **Повторная проверка:** перезапустить `TC-VIS-003` (плюс проверку `TC-VIS-001` для отсутствия регрессий LTR).

### [FAIL-002] `TC-BND-001` — Потеря знака минус (`-42`) и усечение дробной части (`3.14`) в `type="number"`

- **Приоритет / Серьёзность:** P1 / Critical
- **Дата:** 2026-12-22
- **Окружение:** Chromium, `1440×900`, Light, LTR, `http://localhost:3001/component-input`
- **Шаги воспроизведения:**
  1. Открыть `http://localhost:3001/component-input`.
  2. Прокрутить к группе `Boundary & Edge Cases`.
  3. Проверить поля `Negative Number` (`:value="-42"`) и `Decimal Number` (`:value="3.14"`).
- **Ожидаемое поведение:** `Negative Number` отображает `-42`, `Decimal Number` отображает `3.14` без ложной ошибки валидации.
- **Фактическое поведение:** `Negative Number` (`id="ui-10441"`, DOM `type="text"`) отображает `"42"` (`aria-invalid=null`); `Decimal Number` (`id="ui-10445"`, DOM `type="text"`) отображает `"3"` (`aria-invalid="true"`) с сообщением `Введите допустимое значение. Ближайшие допустимые значения: 3 и 4.`.
- **Влияние:** искажение пользовательских и программных числовых данных (`-42 → 42`, `3.14 → 3`).
- **Доказательство:** ![TC-BND-001-neg-dec](./screenshots/TC-BND-001-neg-dec.png)
- **Причина:** не подтверждена (гипотеза: обработка `type="number"` через `Mask` / дефолтный `step="1"` и фильтрацию символов `-` и `.` в `FieldTypeInclude` / `Mask`).
- **Рекомендуемое исправление:** проверить маппинг `type="number"` и маскирование в `packages/constructor/src/constructors/Input/` и `packages/constructor/src/constructors/Mask/` (отдельно проверить необходимость `step="any"` на стенде `DemoInputPage.vue:986`, не скрывая баг компонента с потерей `-` и `.14`).
- **Повторная проверка:** перезапустить `TC-BND-001` и `TC-INT-003`.
