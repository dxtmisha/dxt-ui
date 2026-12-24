# Спецификация тестов: FormattedUnit (`D1FormattedUnit`)

- **Конструктор:** `packages/constructor/src/constructors/FormattedUnit`
- **UI-обёртка:** `packages/d1/src/components/Ui/FormattedUnit/D1FormattedUnit.vue`
- **Демо-страница:** `http://localhost:5174/component-formatted-unit` (`packages/demo/src/pages/components/DemoFormattedUnitPage.vue`)
- **Приоритеты:** `P0` критический, `P1` высокий, `P2` средний, `P3` низкий.
- **Окружение:** HeadlessChrome, 1440×900, если не указано иное; iOS Safari выборочно.

## VIS — Визуальный рендеринг

### [TC-VIS-001] Открыть страницу
- **Priority:** P1 | **Requirement:** Форматирование по локали
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** Фикстуры локалей `en-US`, `ru-RU`, `de-DE`, `vi-VN`, `ar-SA`. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Открыть страницу.
- **Expected:** Значения отформатированы по локали.
- **Postconditions:** Значения компонента и страницы не изменились.
- **Evidence:** Скриншот, вычисленные стили.

### [TC-VIS-002] Включить тёмную тему
- **Priority:** P2 | **Requirement:** WCAG 1.4.3, тёмная тема
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR (тема и направление меняются только по шагам).
- **Test data:** Те же фикстуры. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Включить тёмную тему.
- **Expected:** Контраст не ниже 4.5:1.
- **Postconditions:** Вернуть светлую тему и LTR; значения компонента не изменились.
- **Evidence:** Скриншот, вычисленные стили.

### [TC-VIS-003] Включить RTL
- **Priority:** P1 | **Requirement:** Порядок символов в RTL
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR (тема и направление меняются только по шагам).
- **Test data:** Фикстуры с отрицательными числами, единицами и арабским выводом. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Включить RTL.
- **Expected:** Порядок символов не меняется, арабский текст остаётся RTL.
- **Postconditions:** Вернуть светлую тему и LTR; значения компонента не изменились.
- **Evidence:** Скриншот, вычисленные стили.

### [TC-VIS-004] Все 13 единиц
- **Priority:** P1 | **Requirement:** Пересчёт единиц
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR (тема и направление меняются только по шагам).
- **Test data:** 13 единиц от `millimeter` до `kilometer-per-hour`. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Все 13 единиц.
- **Expected:** Пересчёт и подписи верны.
- **Postconditions:** Значения компонента и страницы не изменились.
- **Evidence:** Скриншот, вычисленные стили.

## INT — Функциональное поведение

### [TC-INT-001] Кнопки значений
- **Priority:** P1 | **Requirement:** `value`
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** `0`, `-40`, `1000`, `''`. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Кнопки значений.
- **Expected:** 0, -40, 1000 пересчитаны, Clear даёт `--`.
- **Postconditions:** Видимое состояние соответствует последнему действию; перезагрузка страницы возвращает исходные значения.
- **Evidence:** Текст и состояние DOM после каждого действия.

### [TC-INT-002] Switch Unit по кругу
- **Priority:** P1 | **Requirement:** `unit`
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** 13 единиц по кругу при значении `100`. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Switch Unit по кругу.
- **Expected:** 13 единиц, затем исходная.
- **Postconditions:** Видимое состояние соответствует последнему действию; перезагрузка страницы возвращает исходные значения.
- **Evidence:** Текст и состояние DOM после каждого действия.

### [TC-INT-003] Switch Locale по кругу
- **Priority:** P2 | **Requirement:** `language`
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** `en-US`, `ru-RU`, `de-DE`, `vi-VN`. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Switch Locale по кругу.
- **Expected:** Формат меняется и возвращается.
- **Postconditions:** Видимое состояние соответствует последнему действию; перезагрузка страницы возвращает исходные значения.
- **Evidence:** Текст и состояние DOM после каждого действия.

### [TC-INT-004] Toggle Mount
- **Priority:** P2 | **Requirement:** Жизненный цикл
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** Значение по умолчанию. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Toggle Mount.
- **Expected:** Элемент удаляется и возвращается.
- **Postconditions:** Видимое состояние соответствует последнему действию; перезагрузка страницы возвращает исходные значения.
- **Evidence:** Текст и состояние DOM после каждого действия.

### [TC-INT-005] `formatting` true и false
- **Priority:** P2 | **Requirement:** `formatting`
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** `100`, `36.6`; `formatting` true/false. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** `formatting` true и false.
- **Expected:** false выводит исходное значение.
- **Postconditions:** Видимое состояние соответствует последнему действию; перезагрузка страницы возвращает исходные значения.
- **Evidence:** Текст и состояние DOM после каждого действия.

### [TC-INT-006] Toggle Formatting с Clear и Set 0
- **Priority:** P2 | **Requirement:** `formatting` и `valueInvalid`
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** `1000`, `''`, `0`; `formatting` true/false. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Toggle Formatting с Clear и Set 0.
- **Expected:** Пусто остаётся пустым без форматирования, `--` с ним.
- **Postconditions:** Видимое состояние соответствует последнему действию; перезагрузка страницы возвращает исходные значения.
- **Evidence:** Текст и состояние DOM после каждого действия.

## BND — Граничные значения

### [TC-BND-001] Ноль, отрицательное, дробное
- **Priority:** P1 | **Requirement:** Ноль и отрицательные числа
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** `0`, отрицательное и дробное значения. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Ноль, отрицательное, дробное.
- **Expected:** Без подмены значения.
- **Postconditions:** Значения компонента и страницы не изменились.
- **Evidence:** DOM, отсутствие ошибок в консоли.

### [TC-BND-002] Unicode, HTML, длинная строка
- **Priority:** P1 | **Requirement:** Безопасность, Unicode
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** Unicode, HTML-строка, длинная строка. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Unicode, HTML, длинная строка.
- **Expected:** Выводится как текст.
- **Postconditions:** Значения компонента и страницы не изменились.
- **Evidence:** DOM, отсутствие ошибок в консоли.

### [TC-BND-003] Пусто, пробелы, undefined, NaN, ±Infinity, `value-invalid`
- **Priority:** P1 | **Requirement:** `valueInvalid`
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** `''`, пробелы, `undefined`, `NaN`, `±Infinity`, `value-invalid="no data"`. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Пусто, пробелы, undefined, NaN, ±Infinity, `value-invalid`.
- **Expected:** `--` или свой текст.
- **Postconditions:** Значения компонента и страницы не изменились.
- **Evidence:** DOM, отсутствие ошибок в консоли.

## RSP — Адаптивность

### [TC-RSP-001] Ширины 1024–320 px
- **Priority:** P2 | **Requirement:** Адаптивность
- **Environment:** HeadlessChrome, ширины из шагов, DPR 1, светлая тема, LTR.
- **Test data:** Вся демо-страница. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Ширины 1024–320 px.
- **Expected:** Нет горизонтальной прокрутки.
- **Postconditions:** Вернуть 1440×900; значения компонента не изменились.
- **Evidence:** Скриншоты, `scrollWidth`.

## A11Y — Доступность

### [TC-A11Y-001] Дерево доступности
- **Priority:** P2 | **Requirement:** WCAG 4.1.2
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR; дерево доступности, без скринридера.
- **Test data:** Фикстуры с `aria-label`. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Дерево доступности.
- **Expected:** Текст доступен; имя задано допустимым способом.
- **Postconditions:** Значения компонента и страницы не изменились.
- **Evidence:** Атрибуты DOM, дерево доступности, измеренный контраст.

### [TC-A11Y-002] Контраст в светлой теме
- **Priority:** P2 | **Requirement:** WCAG 1.4.3
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR; дерево доступности, без скринридера.
- **Test data:** Текст значений в светлой теме. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Контраст в светлой теме.
- **Expected:** Не ниже 4.5:1.
- **Postconditions:** Значения компонента и страницы не изменились.
- **Evidence:** Атрибуты DOM, дерево доступности, измеренный контраст.

## LOG — Ошибки и сеть

### [TC-LOG-001] Консоль за весь прогон
- **Priority:** P1 | **Requirement:** Стабильность
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR; все сценарии прогона.
- **Test data:** Все фикстуры страницы. Режим данных: статические демо-пропы; бэкенд и авторизация не нужны.
- **Preconditions:** Демо-страница свежезагружена: значение `100`, `kilometer`, `en-US`, `formatting` включён.
- **Steps:** Консоль за весь прогон.
- **Expected:** Нет ошибок и предупреждений.
- **Postconditions:** Ошибки и предупреждения записаны; состояние страницы не меняется.
- **Evidence:** Сообщения консоли.
