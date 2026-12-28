# Отчёт о тестировании: TimePicker

## 1. Резюме

- **Объект**: `packages/constructor/src/constructors/TimePicker`, обёртка d1, стенд `http://localhost:5199/component-time-picker`.
- **Ревизия**: коммит `e1e5073a1` + незакоммиченные правки (повторный прогон после исправления всех P0–P3).
- **Дата**: 2026-12-28, Asia/Ho_Chi_Minh.
- **Окружение**: Chrome headless (1440×900, 1024×768, 768×1024, 375×812, 320×568, DPR 1), Firefox headless (статический снимок), iOS Simulator iPhone 17 (Safari; сценарии TimePicker).
- **Итог**: выполнено 60, пройдено 60, провалено 0.
- **Не покрыто**: интерактивные сценарии в Firefox и настольном Safari; скринридер; реальное устройство; IME-композиция в браузере (только юнит-тест); бэкенд не используется; визуальных эталонов нет — снимки являются кандидатами.

## 2. Матрица

### VIS — Отрисовка

| ID | Сценарий | Статус | Фактический результат | Снимок |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Режим циферблата: AM/PM вровень с полями | ✅ | `{"picker":{"x":106,"y":554,"w":328,"h":354},"input":{"x":154,"y":554,"w":164,"h":82},"field":{"x":154,"y":554,"w":72,"h":82},"period":{"x…` | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-dial.png) |
| `TC-VIS-002` | Режим клавиатуры: AM/PM вровень с полями | ✅ | `{"picker":{"x":106,"y":497,"w":328,"h":102},"input":{"x":154,"y":497,"w":164,"h":102},"field":{"x":154,"y":497,"w":72,"h":82},"period":{"…` | ![TC-VIS-002](./screenshots/TC-VIS-002-chromium-keyboard.png) |
| `TC-VIS-006` | Горизонтальная ориентация | ✅ | `{"picker":{"x":106,"y":554,"w":444,"h":256},"input":{"x":106,"y":614,"w":164,"h":82},"field":{"x":106,"y":614,"w":72,"h":82},"period":{"x…` | ![TC-VIS-006](./screenshots/TC-VIS-006-chromium-horizontal.png) |
| `TC-VIS-007` | Горизонтальная ориентация, режим клавиатуры | ✅ | `{"picker":{"x":106,"y":497,"w":208,"h":156},"input":{"x":128,"y":497,"w":164,"h":102},"field":{"x":128,"y":497,"w":72,"h":82},"period":{"…` | ![TC-VIS-007](./screenshots/TC-VIS-007-chromium-horizontal-keyboard.png) |
| `TC-VIS-008` | RTL | ✅ | `{"fields":[1107.375,1199.375],"period":1040,"input":1107}` | ![TC-VIS-008](./screenshots/TC-VIS-008-chromium-rtl.png) |
| `TC-VIS-009` | Тёмная тема | ✅ | `"screenshot"` | ![TC-VIS-009](./screenshots/TC-VIS-009-chromium-dark.png) |
| `TC-VIS-010` | 24-часовой циферблат: два кольца, запрещённые часы приглушены | ✅ | Совпадает | ![TC-VIS-010](./screenshots/TC-VIS-010-chromium-dial-24h.png) |
| `TC-VIS-011` | Отрисовка в Firefox (статический снимок) | ✅ | Компонент отрисован | ![TC-VIS-011](./screenshots/TC-VIS-001-firefox-1440x1600.png) |
| `TC-VIS-012` | Направление текста заголовка в RTL | ✅ | `{"direction":"ltr","text":"10:15 AM"}` | — |
| `TC-VIS-013` | Один переключатель AM/PM | ✅ | `"one AM/PM switch"` | — |

### INT — Поведение

| ID | Сценарий | Статус | Фактический результат | Снимок |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Выбор часа на циферблате переводит к минутам | ✅ | `{"values":["03","15"],"view":"minute","header":"Select time / 03:15 AM / keyboard"}` | — |
| `TC-INT-002` | Черновик не меняет модель до OK | ✅ | `{"values":["03","30"],"model":"v-model: \"10:15\"","header":"Select time / 03:30 AM / keyboard"}` | — |
| `TC-INT-003` | OK записывает модель | ✅ | `{"model":"v-model: \"03:30\"","log":"confirm: \"03:30\" \| change: \"03:30\" \| viewChange: \"hour\" \| input: \"03:30\" \| viewChange: \…` | — |
| `TC-INT-004` | Cancel восстанавливает значение | ✅ | `{"values":["03","30"],"model":"v-model: \"03:30\"","log":"cancel: undefined \| viewChange: \"hour\" \| viewChange: \"minute\" \| input: \…` | — |
| `TC-INT-005` | Переключение PM | ✅ | `{"model":"v-model: \"15:30\"","header":"Select time / 03:30 PM / keyboard"}` | — |
| `TC-INT-006` | Переход в режим клавиатуры фокусирует поле | ✅ | `{"focus":"Minute"}` | — |
| `TC-INT-007` | Набор и Enter подтверждают | ✅ | `{"values":["09","45"],"model":"v-model: \"21:45\"","log":"confirm: \"21:45\" \| change: \"21:45\" \| viewChange: \"hour\" \| input: \"21:…` | — |
| `TC-INT-008` | Неверный ввод блокирует OK | ✅ | `{"values":["99","45"],"okDisabled":true}` | — |
| `TC-INT-009` | Возврат к циферблату сбрасывает неверный текст | ✅ | `{"values":["09","45"],"okDisabled":false}` | — |
| `TC-INT-010` | setValue | ✅ | `{"values":["10","45"],"model":"v-model: \"22:45\""}` | — |
| `TC-INT-011` | setView | ✅ | `"minute"` | — |
| `TC-INT-012` | clear | ✅ | `{"values":["--","--"],"header":"Select time / Select time / keyboard","model":"v-model: \"22:45\""}` | — |
| `TC-INT-013` | cancel после clear | ✅ | `["10","45"]` | — |
| `TC-INT-014` | toggleMode | ✅ | `["10","45"]` | — |
| `TC-INT-015` | confirm | ✅ | `"v-model: \"22:05\""` | — |
| `TC-INT-016` | autoConfirm | ✅ | `{"model":"v-model: \"07:45\"","log":"confirm: \"07:45\" \| change: \"07:45\" \| viewChange: \"hour\" \| input: \"07:45\" \| viewChange: \…` | — |
| `TC-INT-017` | allowInput=false убирает кнопку | ✅ | `"no toggle"` | — |
| `TC-INT-018` | Секунды: набор и Enter | ✅ | `{"values":["07","08","09"],"model":"v-model: \"19:08:09\""}` | — |
| `TC-INT-019` | Возврат к циферблату с секундами | ✅ | `{"dial":"7","view":"hour"}` | — |
| `TC-INT-020` | Последовательный выбор час → минута → секунда | ✅ | `{"values":["02","10","20"],"view":"second"}` | — |
| `TC-INT-021` | Свой footer: Apply активна после выбора | ✅ | `{"values":["14","30"]}` | — |
| `TC-INT-022` | Свой footer: Apply записывает модель | ✅ | `"v-model: \"14:30\""` | — |
| `TC-INT-023` | disabled | ✅ | `{"values":["10","15"],"toggle":true,"ok":true,"cancel":true}` | ![TC-INT-023](./screenshots/TC-VIS-004-chromium-disabled.png) |
| `TC-INT-024` | readonly | ✅ | `{"values":["10","15"],"ok":true}` | ![TC-INT-024](./screenshots/TC-VIS-005-chromium-readonly.png) |
| `TC-INT-025` | Первый выбор на пустом циферблате переводит к минутам | ✅ | `{"values":["14","00"],"view":"minute","note":"first pick on an empty dial"}` | — |
| `TC-INT-026` | Нажатие «02» на пустом 24-часовом циферблате выбирает 02 | ✅ | `{"values":["02","00"],"note":"pressed 02 on an empty 24-hour dial"}` | ![TC-INT-026](./screenshots/TC-INT-026-chromium-empty-dial.png) |
| `TC-INT-027` | Перетаскивание по пустому циферблату | ✅ | `{"values":["06","00"],"view":"minute"}` | — |
| `TC-INT-030` | iOS Safari: крупные поля, цифровая клавиатура, повторный набор «45» → «20» | ✅ | До исправления видна одна цифра из двух; после — 10:20 | ![TC-INT-030](./screenshots/TC-INT-030-ios-safari-retype.png) |
| `TC-INT-031` | iOS Safari: нажатие «02» на пустом циферблате | ✅ | Выбрано 02:00, переход к минутам | ![TC-INT-031](./screenshots/TC-INT-031-ios-safari-empty-dial.png) |

### BND — Граничные случаи

| ID | Сценарий | Статус | Фактический результат | Снимок |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустое состояние после clear | ✅ | `{"values":["",""],"header":"Enter time / Select time / schedule"}` | — |
| `TC-BND-002` | Минуты без часа: OK выключена | ✅ | `{"values":["","20"],"okDisabled":true}` | — |
| `TC-BND-003` | Клик по запрещённому часу берёт ближайший разрешённый | ✅ | `{"after":["00","00"],"note":"nearest enabled hour is taken"}` | — |
| `TC-BND-004` | Выбор разрешённого часа | ✅ | `["02","00"]` | — |
| `TC-BND-005` | Выбор минуты с шагом 15 | ✅ | `["02","30"]` | ![TC-BND-005](./screenshots/TC-BND-005-chromium-range.png) |
| `TC-BND-006` | Набор часа вне диапазона блокирует OK | ✅ | `{"values":["12","30"],"okDisabled":true}` | — |
| `TC-BND-007` | Свой footer: Apply выключена без значения | ✅ | `"Apply disabled while empty"` | — |
| `TC-BND-008-ar-SA` | Локаль ar-SA | ✅ | `{"values":["10","15"],"header":"Select time / 10:15 ص / keyboard"}` | — |
| `TC-BND-008-ru-RU` | Локаль ru-RU | ✅ | `{"values":["10","15"],"header":"Select time / 10:15 / keyboard"}` | — |
| `TC-BND-008-vi-VN` | Локаль vi-VN | ✅ | `{"values":["10","15"],"header":"Select time / 10:15 / keyboard"}` | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Снимок |
| --- | --- | --- | --- | --- |
| `TC-RSP-320` | 320×568, секунды внутри пикера | ✅ | `{"overflow":0,"outside":[0,0,0,0],"seconds":{"picker":{"x":41,"y":2422,"w":238,"h":196},"input":{"x":41,"y":2422,"w":238,"h":102},"field"…` | ![TC-RSP-320](./screenshots/TC-RSP-320-chromium-seconds.png) |
| `TC-RSP-375` | 375×812 | ✅ | `{"overflow":0,"outside":[0,0,0,0],"seconds":{"picker":{"x":41,"y":2354,"w":293,"h":196},"input":{"x":60,"y":2354,"w":256,"h":102},"field"…` | ![TC-RSP-375](./screenshots/TC-RSP-375-chromium-seconds.png) |
| `TC-RSP-768` | 768×1024 | ✅ | `{"overflow":0,"outside":[0,0,0,0],"seconds":{"picker":{"x":49,"y":2030,"w":328,"h":102},"input":{"x":51,"y":2030,"w":256,"h":102},"field"…` | ![TC-RSP-768](./screenshots/TC-RSP-768-chromium-seconds.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Снимок |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Название циферблата следует за единицей | ✅ | `{"label":"Minute","view":"minute"}` | — |
| `TC-A11Y-002` | Стрелки на циферблате | ✅ | `{"values":["03","31"],"now":"31"}` | — |
| `TC-A11Y-003` | Кнопка режима: название без aria-pressed | ✅ | `{"before":["Enter time",null],"after":["Clock",null]}` | — |
| `TC-A11Y-004` | Порядок Tab | ✅ | `["Enter time","Hour: 10","Minute: 15","AMPM","Hour","Cancel","OK","Enter time"]` | — |
| `TC-A11Y-005` | Enter на поле выбирает единицу | ✅ | `"minute"` | — |
| `TC-A11Y-006` | Enter на кнопке режима фокусирует выбранную единицу | ✅ | `{"focus":"Minute","view":"minute"}` | — |
| `TC-A11Y-007` | prefers-reduced-motion | ✅ | `"0s"` | — |

### LOG — Выполнение

| ID | Сценарий | Статус | Фактический результат | Снимок |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Нет ошибок консоли и сети | ✅ | `[]` | — |

## 3. Инженерный и UX-аудит

- Исправлено: пустой циферблат (`ClockDial`); выход полей с секундами за пикер на 320 px; ARIA кнопки режима; цифры и направление заголовка.

## 4. Открытые дефекты

Нет.
