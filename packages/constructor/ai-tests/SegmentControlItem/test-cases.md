# SegmentControlItem: тест-кейсы
Стенды: `/component-segment-control-item` (`-item`) и `/component-segment-control` на `localhost:3000`. Данные: фикстуры демо, бэкенда нет.

## VIS — Визуал

### [TC-VIS-001] Состояния и палитры, светлая тема
- Priority: P1
- Requirement: Все варианты различимы и читаемы
- Environment: встроенный браузер
- Preconditions: Открыт `-item`
- Steps: Просмотреть группы States и Palettes
- Expected result: Подписи читаемы
- Evidence: скриншот

### [TC-VIS-002] Тёмная тема
- Priority: P2
- Requirement: Выбранный сегмент читаем
- Environment: встроенный браузер
- Preconditions: Открыт `/component-segment-control`
- Steps: Переключить тему
- Expected result: Выбранный различим
- Evidence: скриншот

### [TC-VIS-003] RTL
- Priority: P2
- Requirement: Зеркальная раскладка
- Environment: встроенный браузер
- Preconditions: То же
- Steps: Переключить Direction, выбрать третий
- Expected result: Порядок зеркальный, индикатор идёт справа
- Evidence: позиции, скриншот

### [TC-VIS-004] Анимация ширины индикатора
- Priority: P2
- Requirement: Плавные left и width
- Environment: встроенный браузер, вставленные правила
- Preconditions: Сегменты разной ширины
- Steps: Клик по другому сегменту, замер по кадрам
- Expected result: Обе величины меняются плавно
- Evidence: кадры

## INT — Взаимодействие

### [TC-INT-001] Выбор, readonly, disabled, событие
- Priority: P1
- Requirement: События только у доступных
- Environment: Chrome 159, Firefox 162, viewport 1024×768
- Preconditions: Открыт `-item`
- Steps: Мышью: Week, Month, Day, Week, Readonly, Disabled, Track
- Expected result: Выбран Week; от Readonly и Disabled событий нет
- Evidence: текст на странице

### [TC-INT-002] Клавиатура в SegmentControl
- Priority: P1
- Requirement: Стрелки и Enter/Space выбирают
- Environment: Chrome 159, Firefox 162, viewport 1024×768
- Preconditions: Открыт `/component-segment-control`
- Steps: Клик по Third, стрелки, Space/Enter; отдельно Tab на контейнер
- Expected result: Выбор меняется
- Evidence: aria-selected

### [TC-INT-003] Hover и pressed
- Priority: P2
- Requirement: Видимый отклик
- Environment: Chrome 159, Firefox 162, viewport 1024×768
- Preconditions: Открыт `-item`
- Steps: Навести, нажать и держать мышь
- Expected result: Оверлей 0.04 и 0.1
- Evidence: computed style, скриншот

### [TC-INT-004] Skeleton, mount, ссылка
- Priority: P2
- Requirement: Переключатели и href работают
- Environment: Chrome 159, Firefox 162, viewport 1024×768
- Preconditions: Открыт `-item`
- Steps: Toggle Skeleton, Toggle Mount дважды, клик Anchor href
- Expected result: Состояние восстанавливается, hash меняется
- Evidence: DOM, hash

## BND — Границы

### [TC-BND-001] Длинный, юникод, HTML-текст, 0, пустая подпись
- Priority: P2
- Requirement: Текст выводится безопасно
- Environment: встроенный браузер
- Preconditions: Открыт `-item`
- Steps: Проверить группу Boundary
- Expected result: Нет разметки из текста и переполнения элементов
- Evidence: DOM

### [TC-BND-002] Disabled и Loading в SegmentControl
- Priority: P2
- Requirement: Не выбираются
- Environment: Chrome 159, Firefox 162, viewport 1024×768
- Preconditions: Выбран Active A
- Steps: Клик Disabled B, Loading C
- Expected result: Остаётся a
- Evidence: текст

## RSP — Устройства

### [TC-RSP-001] Брейкпоинты
- Priority: P3
- Requirement: adaptive и container
- Environment: —
- Preconditions: —
- Steps: —
- Expected result: —
- Evidence: —

### [TC-RSP-002] iOS Safari, касание
- Priority: P2
- Requirement: Рендер и тап
- Environment: iPhone 17, iOS 27.3, Simulator
- Preconditions: Открыт `/component-segment-control`
- Steps: Тап Second
- Expected result: Выбран second
- Evidence: скриншот

## A11Y — Доступность

### [TC-A11Y-001] Достижимость одиночного элемента
- Priority: P1
- Requirement: WCAG 2.1.1
- Environment: Chrome 159, Firefox 162, viewport 1024×768
- Preconditions: Открыт `-item`
- Steps: Нажимать Tab
- Expected result: Фокус доходит до сегментов и ссылок
- Evidence: порядок фокуса

### [TC-A11Y-002] Роли и объявление фокуса
- Priority: P2
- Requirement: APG Tabs
- Environment: Chrome, дерево доступности
- Preconditions: Открыт `/component-segment-control`
- Steps: Снять дерево, двигать стрелками
- Expected result: Фокусная вкладка объявляется
- Evidence: дерево, DOM

### [TC-A11Y-003] Forced colors
- Priority: P1
- Requirement: Выбор различим без фона
- Environment: Chrome, эмуляция
- Preconditions: То же
- Steps: Включить forced-colors
- Expected result: Выбранный обведён
- Evidence: скриншот

### [TC-A11Y-004] Reduced motion
- Priority: P3
- Requirement: Без движения
- Environment: Chrome, эмуляция
- Preconditions: То же
- Steps: Включить reduce, переключить
- Expected result: Переход отключён
- Evidence: computed style

## LOG — Рантайм

### [TC-LOG-001] Консоль и запросы
- Priority: P2
- Requirement: Нет ошибок
- Environment: Chrome 159, Firefox 162, viewport 1024×768
- Preconditions: Сценарии выше
- Steps: Собирать console, pageerror, requestfailed
- Expected result: Пусто
- Evidence: лог
