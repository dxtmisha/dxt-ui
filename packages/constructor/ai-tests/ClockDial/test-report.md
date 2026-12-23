# Отчёт о визуальном и функциональном тестировании: `ClockDial`

## 1. Сводка

| Параметр | Значение |
| --- | --- |
| Компонент | `ClockDial` (`packages/constructor/src/constructors/ClockDial`, `packages/d1/src/components/Ui/ClockDial`) |
| Стенд | `http://localhost:3000/component-clock-dial` (`@dxtmisha/demo`) |
| Дата прогона | 23.12.2026 |
| Браузер и окружение | Встроенный браузер (macOS, `1440×900`, `375×812`, `320×568`, светлая/тёмная тема, LTR/RTL) |
| Данные бэкенда | Не используются |
| Итог | **7 ✅ / 1 ⚠️ / 4 ❌** (всего 12 сценариев) |
| Связанное код-ревью | [code_review_ClockDial_entity.md](./code_review_ClockDial_entity.md) — **C (70/100, Frozen)** |
| Качество кода | `vitest`: 11/11 файлов (129/129 PASS), `eslint`: 0 ошибок, `vue-tsc`: 0 ошибок |

**Не проверялось:** `iOS Simulator` (`CoreSimulatorService` недоступен в песочнице), `Firefox`, `WebKit desktop`, скринридер.

## 2. Матрица проверок

### VIS — Визуальный рендер и темы

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-VIS-001` | Типы (`12`, `24`, `minute`, `second`) и режим часов `clock` | ⚠️ | Все 4 интерактивных циферблата `256×256 px`: внешнее кольцо `24h` на радиусе `100 px`, внутреннее — `68 px`; на `minute`/`second` видны только кратные `5`; в режиме `clock` (`role="timer"`) корректные углы стрелок и текст. **Замечание (демо):** длинный экранированный текст центра перекрывает метки `17–19` / `04`/`08` |
| `TC-VIS-002` | Контраст выбранного внутреннего кольца в `24h` | ❌ | `.d1-clockDial--type--24 .d1-clockDial__value:nth-child(n+13)` (`0,3,0`) перебивает `.d1-clockDial__value--selected` (`0,1,0`) и сбрасывает opacity текста с `0.92` до `0.64`: светлая тема `06` = `rgba(248, 250, 252, 0.92)` vs `00`/`18` = `rgba(248, 250, 252, 0.64)`; тёмная тема `06` = `rgba(2, 6, 23, 0.92)` vs `00`/`18` = `rgba(2, 6, 23, 0.64)` |
| `TC-VIS-003` | Состояния (`disabled`, `readonly`, светлая/тёмная темы, 24 палитры) | ❌ | Темы и палитры переключаются корректно, но: (1) в `readonly` `.d1-clockDial__censor` показывает `cursor: pointer`; (2) в `disabled` (тёмная тема) `.d1-clockDial__point` сохраняет `background-opacity: 1` (полностью белая точка при стрелке `0.36`) |

### INT — Интерактивность и состояния

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-INT-001` | Клик и drag по `.d1-clockDial__censor` | ✅ | Drag на `12h` (`12 → 1 → 2 → 3`), `24h` (`18 → 19 → 21`), `minute` (`15 → 30 → 45`) работает плавно без потери элементов; события `update:modelValue` (при drag) и `changeLite` (при отпускании) эмитятся корректно |
| `TC-INT-002` | Клавиатурная навигация | ✅ | `ArrowRight`/`ArrowUp`/`ArrowLeft`/`ArrowDown`/`Home`/`End` и переходы `12 ↔ 1` (`12h`), `23 ↔ 0 ↔ 1` (`24h`) работают; `Home`/`End` в `24h` переводят на `1` / `0` (порядок `01..23, 00`) |
| `TC-INT-003` | Блокировка `disabled` / `readonly` | ✅ | На обоих `aria-disabled="true"`, `tabindex="-1"` (на `readonly` также `aria-readonly="true"`). Клик, drag, `ArrowRight` и `Home` не меняют значения (`Blocked Interaction Count: 0`) |
| `TC-INT-004` | Программные кнопки, `expose` и жизненный цикл | ✅ | `Set 12h = 9`, `Clear 12h` (стрелка скрыта), `Set 24h = 0`, `Advance Time` (`10:15:30 → 11:30:45`), `expose.setValue(6/undefined)`, `selectByCoordinates()` и `v-if` mount/unmount работают |

### BND — Граничные значения

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-BND-001` | `min`/`max`/`step`, строковые границы | ✅ | `Constrained 12h` (`3..9`): `1,2,10,11,12` отключены, клик игнорируется, `ArrowLeft` с `3` оборачивается на `9`. `Step 5 minute`: `48` меток отключены, клик по `00` выбирает `0`. `String range 24h`: доступны только `8,10,12,14,16,18` |

### RSP — Адаптивность и RTL

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-RSP-001` | `375×812` и `320×568` | ✅ | Горизонтального переполнения нет (`0 px` сдвига), циферблаты `256×256` помещаются без обрезки |
| `TC-RSP-002` | RTL (`dir="rtl"`) | ❌ | **Коллапс геометрии:** на циферблате `x=1104..1360` все метки сжались в круг ~`40 px` в центре (`12: (1212, 420)`, `3: (1232, 440)`, `6: (1212, 460)`, `9: (1192, 440)`), а `.d1-clockDial__point` сместилась к правому краю (`x=1348, y=454`). Причина: отсутствие `direction: ltr` в `ClockDial/style.scss` |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-A11Y-001` | ARIA и `:focus-visible` | ❌ | `:focus-visible` корректен (`solid 4px`, `rgba(30,64,175,0.72)` светлая / `rgba(191,219,254,0.72)` тёмная), `clock` (`role="timer"`) корректен. **Дефект:** `12h`, `24h`, `minute`, `second` без явных `min`/`max` выставляют `aria-valuemin="0"` и `aria-valuemax="60"` из `defaultsClockDial` |

### LOG — Консоль и сеть

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-LOG-001` | Ошибки консоли и запросы | ✅ | `0` ошибок консоли / предупреждений Vue, `47/47` запросов успешно |

## 3. Инженерный и UX-аудит

- Вся TypeScript-логика (`ClockDial.ts`, `ClockDialArrows`, `ClockDialControl`, `ClockDialEmit`, `ClockDialEvent`, `ClockDialList`, `ClockDialSelect`, `ClockDialValue`, `ClockDialDesign.tsx`) и 129/129 тестов работают безупречно.
- Все подтверждённые провалы — в CSS-слоях (`constructor/ClockDial/style.scss`, `d1/ClockDial/properties.json`) и общих значениях по умолчанию `defaultsClockDial`.

## 4. Активные дефекты

| ID | Приоритет | Проблема | Где |
| --- | :---: | --- | --- |
| `TC-RSP-002` | P1 | Коллапс меток в центр и сдвиг точки вправо в `dir="rtl"` (нужен `direction: ltr` на циферблате) | `packages/constructor/src/constructors/ClockDial/style.scss` |
| `TC-VIS-002` | P1 | `.d1-clockDial--type--24 .d1-clockDial__value:nth-child(n+13)` снижает контраст выбранных часов внутреннего кольца (`0.92 → 0.64`) | `packages/d1/src/components/Ui/ClockDial/properties.json` / `styleToken.scss` |
| `TC-A11Y-001` | P1 | `aria-valuemin="0"` / `aria-valuemax="60"` вместо диапазона режима (`1..12`, `0..23`, `0..59`) | `packages/constructor/src/constructors/ClockDial/props.ts` / `ClockDial.ts` |
| `TC-VIS-003` | P2 | `cursor: pointer` на `censor` в `readonly` и `background-opacity: 1` на центральной точке в `disabled` (тёмная тема) | `ClockDial/style.scss`, `d1/ClockDial/properties.json` |
| `TC-VIS-001` | P3 | Перекрытие меток длинным текстом центра в граничных кейсах демо | `DemoClockDialPage.vue` |

После исправления перепрогнать `TC-RSP-002`, `TC-VIS-002`, `TC-VIS-003`, `TC-A11Y-001`.
