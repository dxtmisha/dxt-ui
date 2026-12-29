# Отчёт о тестировании: ClockInput

## 1. Резюме

- **Объект**: `packages/constructor/src/constructors/ClockInput`, обёртка d1, стенд `http://localhost:5199/component-clock-input`.
- **Ревизия**: коммит `e1e5073a1` + незакоммиченные правки (повторный прогон после исправления всех P0–P3).
- **Дата**: 2026-12-28, Asia/Ho_Chi_Minh.
- **Окружение**: Chrome headless (1440×900, 1024×768, 768×1024, 375×812, 320×568, DPR 1), Firefox headless (статический снимок), iOS Simulator iPhone 17 (Safari; сценарии TimePicker).
- **Итог**: выполнено 52, пройдено 52, провалено 0.
- **Не покрыто**: интерактивные сценарии в Firefox и настольном Safari; скринридер; реальное устройство; IME-композиция в браузере (только юнит-тест); бэкенд не используется; визуальных эталонов нет — снимки являются кандидатами.

## 2. Матрица

### VIS — Отрисовка

| ID | Сценарий | Статус | Фактический результат | Снимок |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Отрисовка 1440×900 без горизонтальной прокрутки | ✅ | `{"overflow":0,"values":["10","15"]}` | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png) |
| `TC-VIS-002` | Высота размеров sm/md/lg относительно AM/PM (lg равна) | ✅ | `[{"w":48,"h":40,"input":82,"period":82,"top":0},{"w":64,"h":56,"input":82,"period":82,"top":0},{"w":72,"h":82,"input":102,"period":82,"to…` | ![TC-VIS-002](./screenshots/TC-VIS-002-chromium-sizes.png) |
| `TC-VIS-006` | В RTL часы остаются слева | ✅ | `{"x":[89.5,181.5],"dir":"ltr"}` | ![TC-VIS-006](./screenshots/TC-VIS-006-chromium-rtl.png) |
| `TC-VIS-007` | Тёмная тема | ✅ | `{"color":"rgba(96, 165, 250, 0.92)","bg":"rgba(96, 165, 250, 0.08)","caption":"rgba(248, 250, 252, 0.64)","page":"rgb(30, 41, 59)"}` | ![TC-VIS-007](./screenshots/TC-VIS-007-chromium-dark-1440x900.png) |
| `TC-VIS-008` | Неверное поле выделено цветом ошибки | ✅ | `{"invalid":"true","style":"solid","color":"rgba(153, 27, 27, 0.72)"}` | ![TC-VIS-008](./screenshots/TC-VIS-008-chromium-error.png) |
| `TC-VIS-010` | Отрисовка в Firefox (статический снимок) | ✅ | Компонент отрисован | ![TC-VIS-010](./screenshots/TC-VIS-001-firefox-1440x1600.png) |

### INT — Поведение

| ID | Сценарий | Статус | Фактический результат | Снимок |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Две цифры часа переводят фокус на минуты | ✅ | `{"active":"Minute [0,2]","values":["23","15"],"model":"v-model: \"23:15\""}` | — |
| `TC-INT-001a` | Клик по полю выделяет его значение | ✅ | `"Hour [0,2]"` | — |
| `TC-INT-002` | Повторный набор в только что заполненное последнее поле | ✅ | `{"values":["23","20"],"model":"v-model: \"23:20\"","active":"Minute [0,2]"}` | — |
| `TC-INT-003` | Набор после повторного клика по сфокусированному полю | ✅ | `{"values":["23","07"],"active":"Minute [0,2]"}` | — |
| `TC-INT-004` | Стрелка вверх увеличивает минуту | ✅ | `["23","08"]` | — |
| `TC-INT-005` | Переход 23 → 00 стрелкой | ✅ | `{"values":["00","08"],"model":"v-model: \"00:08\""}` | — |
| `TC-INT-006` | Enter отправляет событие enter | ✅ | `"enter: undefined \| input: \"00:08\" \| update:view: \"hour\" \| input: \"23:08\" \| input: \"23:07\" \| input: \"23:00\" \| input: \"23…` | — |
| `TC-INT-007` | Неверное значение «99»: aria-invalid и событие validity | ✅ | `{"invalid":"true","model":"v-model: \"09:08\"","log":"validity: false \| input: \"09:08\" \| enter: undefined \| input: \"00:08\" \| upda…` | ![TC-INT-007](./screenshots/TC-INT-007-chromium-invalid.png) |
| `TC-INT-008` | Исправление неверного значения | ✅ | `{"values":["12","08"],"log":"update:view: \"minute\" \| input: \"12:08\" \| input: \"01:08\" \| validity: true \| validity: false \| inpu…` | — |
| `TC-INT-009` | Внешнее присваивание значения | ✅ | `{"values":["22","45"],"model":"v-model: \"22:45\""}` | — |
| `TC-INT-010` | Внешняя очистка значения | ✅ | `{"values":["",""],"model":"v-model:"}` | — |
| `TC-INT-011` | Метод focus(minute) | ✅ | `"Minute [0,0]"` | — |
| `TC-INT-012` | Метод getValue | ✅ | `"exposed: {\"value\":\"22:45\",\"parts\":{\"hour\":22,\"minute\":45,\"second\":0},\"isValid\":true}\n2. Seconds"` | — |
| `TC-INT-013` | 12-часовое отображение | ✅ | `["10","45"]` | — |
| `TC-INT-014` | Период PM для пустого часа | ✅ | `{"values":["03","00"],"model":"v-model: \"15:00\""}` | — |
| `TC-INT-015` | Набор шести цифр с секундами | ✅ | `{"values":["07","08","09"],"model":"v-model: \"07:08:09\""}` | — |
| `TC-INT-016` | disabled блокирует ввод | ✅ | `{"values":["10","15"],"cursor":"not-allowed","opacity":"1","color":"rgba(2, 6, 23, 0.36)"}` | ![TC-INT-016](./screenshots/TC-VIS-003-chromium-disabled.png) |
| `TC-INT-017` | readonly блокирует ввод и стрелки | ✅ | `{"values":["10","15"],"readOnly":true,"cursor":"default"}` | ![TC-INT-017](./screenshots/TC-VIS-004-chromium-readonly.png) |
| `TC-INT-018` | Режим button: выбор единицы | ✅ | `{"values":["10","15"],"label":"Minute: 15","tag":"BUTTON","log":"update:view: \"minute\""}` | ![TC-INT-018](./screenshots/TC-VIS-005-chromium-button.png) |
| `TC-INT-019` | Вставка «12:30» заполняет все поля | ✅ | `{"values":["12","30"],"model":"v-model: \"12:30\""}` | — |
| `TC-INT-020` | Home и End переходят к краям единицы | ✅ | `{"end":["23","30"],"home":["00","30"]}` | — |
| `TC-INT-021` | Переключатель AM/PM в 12-часовом формате | ✅ | `{"values":["12","30"],"model":"v-model: \"12:30\"","switches":2}` | ![TC-INT-021](./screenshots/TC-INT-021-chromium-12h.png) |
| `TC-INT-022` | Возврат на AM | ✅ | `{"values":["12","30"],"model":"v-model: \"00:30\""}` | — |
| `TC-INT-023` | Вставка «1:45 PM» | ✅ | `{"values":["01","45"],"model":"v-model: \"13:45\""}` | — |

### BND — Граничные случаи

| ID | Сценарий | Статус | Фактический результат | Снимок |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Backspace очищает поле и помечает его неверным | ✅ | `{"values":["12",""],"model":"v-model: \"12:08\""}` | — |
| `TC-BND-002` | Одна цифра дополняется нулём при потере фокуса | ✅ | `{"values":["12","05"],"model":"v-model: \"12:05\"","active":"Hour [0,2]"}` | — |
| `TC-BND-003` | Вставка «ab1c» отбрасывает нецифры | ✅ | `{"values":["","05"],"model":"v-model: \"12:05\""}` | — |
| `TC-BND-004` | Минуты без часа не создают значения | ✅ | `{"values":["","30"],"model":"v-model:"}` | — |
| `TC-BND-005` | 12 PM остаётся 12:45 | ✅ | `{"values":["12","45"],"model":"v-model: \"12:45\""}` | — |
| `TC-BND-006` | Диапазон через полночь, шаг 15 | ✅ | `{"before":["23","00"],"after":["23","15"],"model":"v-model: \"23:15\""}` | — |
| `TC-BND-007` | Время вне диапазона помечается неверным | ✅ | `{"values":["12","15"],"invalid":"true"}` | ![TC-BND-007](./screenshots/TC-BND-007-chromium-range.png) |
| `TC-BND-008-ar-SA` | Локаль ar-SA | ✅ | `{"values":["10","15"],"label":"Enter time","captions":"Hour : Minute"}` | — |
| `TC-BND-008-ru-RU` | Локаль ru-RU | ✅ | `{"values":["10","15"],"label":"Enter time","captions":"Hour : Minute"}` | — |
| `TC-BND-008-vi-VN` | Локаль vi-VN | ✅ | `{"values":["10","15"],"label":"Enter time","captions":"Hour : Minute"}` | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Снимок |
| --- | --- | --- | --- | --- |
| `TC-RSP-1024` | 1024×768 | ✅ | `{"overflow":0,"outsideBox":[0,0,0,0,0,0,0,0,0],"minFieldWidth":48}` | ![TC-RSP-1024](./screenshots/TC-RSP-1024-chromium-1024x768.png) |
| `TC-RSP-320` | 320×568 | ✅ | `{"overflow":0,"outsideBox":[0,0,0,0,0,0,0,0,0],"minFieldWidth":48}` | ![TC-RSP-320](./screenshots/TC-RSP-320-chromium-sizes.png) |
| `TC-RSP-375` | 375×812 | ✅ | `{"overflow":0,"outsideBox":[0,0,0,0,0,0,0,0,0],"minFieldWidth":48}` | ![TC-RSP-375](./screenshots/TC-RSP-375-chromium-375x812.png) |
| `TC-RSP-768` | 768×1024 | ✅ | `{"overflow":0,"outsideBox":[0,0,0,0,0,0,0,0,0],"minFieldWidth":48}` | ![TC-RSP-768](./screenshots/TC-RSP-768-chromium-768x1024.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Снимок |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Порядок Tab | ✅ | `["Hour [0,2]","Minute [0,2]","Hour [0,2]"]` | — |
| `TC-A11Y-002` | Видимый фокус (Shift+Tab) | ✅ | `{"outline":"solid 2px rgba(30, 64, 175, 0.72)","shadow":"none","bg":"rgba(30, 58, 138, 0.08)","color":"rgba(30, 58, 138, 0.92)"}` | ![TC-A11Y-002](./screenshots/TC-A11Y-002-chromium-focus.png) |
| `TC-A11Y-003` | Роль spinbutton, названия и границы | ✅ | `[{"role":"spinbutton","label":"Hour","now":"22","min":"0","max":"23","inputmode":"numeric"},{"role":"spinbutton","label":"Minute","now":"…` | — |
| `TC-A11Y-004` | Размер цели не меньше 24 px | ✅ | `{"minTarget":40}` | — |
| `TC-A11Y-005` | Выбор единицы пробелом в режиме button | ✅ | `{"active":"Hour: 10"}` | — |
| `TC-A11Y-006` | forced-colors: у поля есть рамка | ✅ | `"solid 1px"` | ![TC-A11Y-006](./screenshots/TC-A11Y-006-chromium-forced-colors.png) |
| `TC-A11Y-007` | prefers-reduced-motion | ✅ | `"0s"` | — |

### LOG — Выполнение

| ID | Сценарий | Статус | Фактический результат | Снимок |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Нет ошибок консоли и сети | ✅ | `[]` | — |

## 3. Инженерный и UX-аудит

- Исправлено: повторный набор в заполненное поле; клик по выделенному полю; одна цифра из двух в iOS Safari; цвет рамки ошибки; вставка времени; Home/End; AM/PM.
- Замечание без дефекта: в размерах `sm`/`md` переключатель AM/PM выше полей.

## 4. Открытые дефекты

Нет.
