# Тест-кейсы: FieldLabel

Демо: `http://localhost:3000/component-field-label`. Данные: статические примеры демо, бэкенд не используется. Предусловие: свежая загрузка страницы.

## VIS

### [TC-VIS-001] Отрисовка вариантов

- Priority: P1
- Steps: Открыть демо в ширине 1440.
- Expected result: Нет переполнения, звёздочка внутри метки.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-VIS-002] Тёмная тема и RTL

- Priority: P2
- Steps: Переключить Theme и Direction.
- Expected result: Порядок зеркален, текст читается.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-VIS-003] Скелетон

- Priority: P2
- Steps: Открыть группу Loading & Skeleton.
- Expected result: Под D1Skeleton заглушка, без обёртки обычная метка.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-VIS-004] Курсор над строкой метки

- Priority: P3
- Steps: Навести на счётчик и пустое место строки.
- Expected result: Курсор стрелка.
- Evidence: см. строку в [test-report.md](./test-report.md).

## INT

### [TC-INT-001] Переключение частей метки

- Priority: P1
- Steps: Нажимать Toggle Label, Required, Loading, Skeleton, Counter, Slot.
- Expected result: Содержимое label соответствует состоянию.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-INT-002] Снятие required

- Priority: P2
- Steps: Нажать Toggle Required.
- Expected result: Звёздочка исчезает.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-INT-003] Выключение загрузки

- Priority: P2
- Steps: Дважды нажать Toggle Loading.
- Expected result: Индикатор не виден.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-INT-004] Монтирование

- Priority: P2
- Steps: Несколько раз нажать Toggle Mount.
- Expected result: Метка появляется и исчезает без ошибок.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-INT-005] Активация метки с for

- Priority: P1
- Steps: Кликнуть или тапнуть по метке.
- Expected result: Фокус в связанном поле.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-INT-006] Клик по счётчику

- Priority: P3
- Steps: Кликнуть по счётчику составного поля.
- Expected result: Фокус не меняется: счётчик вне `<label>`.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-INT-007] Встраивающие компоненты

- Priority: P1
- Steps: Открыть страницы компонентов с FieldLabel, сравнить вид, кликнуть по тексту метки.
- Expected result: Вид не изменён, фокус переходит в связанное поле.
- Evidence: см. строку в [test-report.md](./test-report.md).

## BND

### [TC-BND-001] Пустая метка

- Priority: P1
- Steps: Открыть Empty Probe.
- Expected result: Ничего не рендерится.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-BND-002] Числа и один символ

- Priority: P2
- Steps: Открыть Boundary & Edge Cases.
- Expected result: Значения выводятся, включая 0.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-BND-003] HTML в метке

- Priority: P1
- Steps: Открыть пример с тегом img.
- Expected result: Выводится текстом.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-BND-004] Длинный текст и Юникод

- Priority: P2
- Steps: Открыть узкие примеры.
- Expected result: Перенос без переполнения.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-BND-005] Порог и лимит счётчика

- Priority: P2
- Steps: Четыре раза нажать Counter +10.
- Expected result: Появляются сообщения об остатке и превышении.
- Evidence: см. строку в [test-report.md](./test-report.md).

## RSP

### [TC-RSP-001] 375×812

- Priority: P2
- Steps: Открыть демо.
- Expected result: Нет переполнения.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-RSP-002] 320×568

- Priority: P1
- Steps: Открыть демо.
- Expected result: Нет переполнения.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-RSP-003] 720×450

- Priority: P2
- Steps: Открыть демо.
- Expected result: Нет переполнения.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-RSP-004] Mobile Safari

- Priority: P2
- Steps: Открыть демо в iOS Simulator и прокрутить.
- Expected result: Макет корректен.
- Evidence: см. строку в [test-report.md](./test-report.md).

## A11Y

### [TC-A11Y-001] Имя связанного поля

- Priority: P2
- Steps: Прочитать дерево доступности поля со счётчиком и загрузкой.
- Expected result: Имя равно тексту метки.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-A11Y-002] Звёздочка

- Priority: P2
- Steps: Прочитать имя поля с required.
- Expected result: Имя не содержит *.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-A11Y-003] Интервалы текста

- Priority: P2
- Steps: Добавить стили WCAG 1.4.12 при ширине 375.
- Expected result: Нет переполнения.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-A11Y-004] Forced colors и reduced motion

- Priority: P3
- Steps: Включить эмуляцию.
- Expected result: Содержимое видно.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-A11Y-005] Скринридер

- Priority: P2
- Steps: Прочитать метку и поле.
- Expected result: Объявляется имя и обязательность.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-A11Y-006] Имена элементов встраивающих компонентов

- Priority: P2
- Steps: Прочитать дерево доступности страниц.
- Expected result: Имя равно тексту метки, нужная информация не теряется.
- Evidence: см. строку в [test-report.md](./test-report.md).

## LOG

### [TC-LOG-001] Ошибки выполнения

- Priority: P1
- Steps: Следить за консолью во всех сценариях.
- Expected result: Нет ошибок.
- Evidence: см. строку в [test-report.md](./test-report.md).

### [TC-LOG-002] Дев-сервер

- Priority: P3
- Steps: Открыть демо в iOS.
- Expected result: Страница отдаётся с первого раза.
- Evidence: см. строку в [test-report.md](./test-report.md).
