# Спецификация тестов: Image (`D1Image`)

- **Конструктор:** `packages/constructor/src/constructors/Image`
- **UI-обёртка:** `packages/d1/src/components/Ui/Image/D1Image.vue`
- **Демо-страница:** `/component-image` (`packages/demo/src/pages/components/DemoImagePage.vue`); TC-INT-006: `/component-input-file-item`
- **Приоритеты:** `P0` критический, `P1` высокий, `P2` средний, `P3` низкий.
- **Окружение:** HeadlessChrome, iOS Safari; 1440×900, если не указано иное.

## VIS — Визуальный рендеринг

### [TC-VIS-001] Все типы источников
- **Priority:** P1 | **Requirement:** `value`
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR; дополнительно iOS Safari.
- **Test data:** `picsum.photos` 400×300, 600×400, 300×500; SVG 120×120; `/image-demo.pdf`; иконки, `flag-us`, `flag-vn`, `#4CAF50`. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Демо-страница свежезагружена, картинки загружены.
- **Steps:** Осмотреть группы источников, иконок, флагов и цветов.
- **Expected:** Каждый тип отображается.
- **Postconditions:** Значения компонента и страницы не изменились.
- **Evidence:** Скриншот.

### [TC-VIS-002] Тёмная тема
- **Priority:** P2 | **Requirement:** Токены темы
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR (тема или направление меняются в шагах).
- **Test data:** Фикстуры TC-VIS-001. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Демо-страница свежезагружена, картинки загружены.
- **Steps:** Переключить тему на тёмную.
- **Expected:** Всё различимо.
- **Postconditions:** Вернуть светлую тему и LTR; значения компонента не изменились.
- **Evidence:** Скриншот.

### [TC-VIS-003] Флаги `flag-*` и `f-*`
- **Priority:** P2 | **Requirement:** Растяжение по контейнеру
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR; дополнительно iOS Safari.
- **Test data:** `flag-us` и `f-us`. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Группа флагов. Демо-страница свежезагружена, картинки загружены.
- **Steps:** Сравнить `flag-us` и `f-us`.
- **Expected:** Оба вида растянуты по контейнеру.
- **Postconditions:** Значения компонента и страницы не изменились.
- **Evidence:** Скриншот, размеры `svg image`.

### [TC-VIS-004] RTL
- **Priority:** P1 | **Requirement:** Направление
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR (тема или направление меняются в шагах).
- **Test data:** Фикстуры TC-VIS-001. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Демо-страница свежезагружена, картинки загружены.
- **Steps:** Переключить направление на RTL.
- **Expected:** Изображение не зеркалится, переполнения нет.
- **Postconditions:** Вернуть светлую тему и LTR; значения компонента не изменились.
- **Evidence:** Скриншот, `direction`.

## INT — Функциональное поведение

### [TC-INT-001] `turn`, `disabled`, `hide`, `static`
- **Priority:** P1 | **Requirement:** Состояния
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** Фото группы «Visual States», переключатели `turn`, `disabled`, `hide`, `static`. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Группа состояний. Демо-страница свежезагружена, картинки загружены.
- **Steps:** Нажать переключатели по очереди.
- **Expected:** Поворот, grayscale, opacity 0, relative.
- **Postconditions:** Видимое состояние соответствует последнему действию; перезагрузка страницы возвращает исходные значения.
- **Evidence:** Вычисленные стили.

### [TC-INT-002] `size` для фона и `img`
- **Priority:** P1 | **Requirement:** `size`
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** Фото группы «Visual States»; `size`: `auto`, `contain`, `cover`; `tagImg` выключен и включён. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Группа состояний. Демо-страница свежезагружена, картинки загружены.
- **Steps:** Выбрать auto, contain, cover без `tagImg` и с ним.
- **Expected:** Режим совпадает с выбранным.
- **Postconditions:** Видимое состояние соответствует последнему действию; перезагрузка страницы возвращает исходные значения.
- **Evidence:** Вычисленные стили.

### [TC-INT-003] Смена источника и expose
- **Priority:** P1 | **Requirement:** `getType`, `getData`
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** Image 1, Image 2, иконка `home`, `flag-vn`, `#4CAF50`, `Uint8Array` с SVG, `null`. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Группа events/expose. Демо-страница свежезагружена, картинки загружены.
- **Steps:** Переключить 7 источников.
- **Expected:** Значения соответствуют источнику.
- **Postconditions:** Видимое состояние соответствует последнему действию; перезагрузка страницы возвращает исходные значения.
- **Evidence:** Текст на странице.

### [TC-INT-004] `load`, `picture`, `srcset`
- **Priority:** P1 | **Requirement:** Выбранный источник
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** Фикстуры `picture` и `srcset` с `picsum.photos`. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Группа `img`. Демо-страница свежезагружена, картинки загружены.
- **Steps:** Прочитать данные после загрузки.
- **Expected:** Данные выбранного браузером источника.
- **Postconditions:** Видимое состояние соответствует последнему действию; перезагрузка страницы возвращает исходные значения.
- **Evidence:** Текст на странице.

### [TC-INT-005] Unmount, mount, `lazy`, `adaptive`
- **Priority:** P1 | **Requirement:** Жизненный цикл
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** Фикстура группы lifecycle, `lazy`, `adaptive`. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Группа lifecycle. Демо-страница свежезагружена, картинки загружены.
- **Steps:** Снять, вернуть, выключить adaptive.
- **Expected:** Изображение восстанавливается.
- **Postconditions:** Видимое состояние соответствует последнему действию; перезагрузка страницы возвращает исходные значения.
- **Evidence:** DOM и стили.

### [TC-INT-006] `InputFileItem` только с `File`
- **Priority:** P1 | **Requirement:** `ImageInclude`
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR, страница `/component-input-file-item`.
- **Test data:** Объект `File` с изображением, без других полей. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** `component-input-file-item`. Демо-страница свежезагружена, картинки загружены.
- **Steps:** Передать только `File`.
- **Expected:** Миниатюра видна.
- **Postconditions:** Видимое состояние соответствует последнему действию; перезагрузка страницы возвращает исходные значения.
- **Evidence:** Скриншот.

## BND — Граничные значения

### [TC-BND-001] Пустые значения
- **Priority:** P1 | **Requirement:** `value`
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** `''`, пробелы, `null`, `undefined`, отсутствие `value`. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Группа boundary. Демо-страница свежезагружена, картинки загружены.
- **Steps:** Пусто, пробелы, `null`, `undefined`, без пропа.
- **Expected:** Нет фона и текста.
- **Postconditions:** Значения компонента и страницы не изменились.
- **Evidence:** Классы.

### [TC-BND-002] HTML в `alt`, узкий контейнер
- **Priority:** P1 | **Requirement:** Безопасность, размеры
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** Строка с HTML в `alt`; узкий контейнер демо. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Группа boundary. Демо-страница свежезагружена, картинки загружены.
- **Steps:** Осмотреть элементы.
- **Expected:** Текст только в `aria-label`, без переполнения.
- **Postconditions:** Значения компонента и страницы не изменились.
- **Evidence:** DOM, ширина.

### [TC-BND-003] SVG из байтов с BOM, пробелами, комментарием, doctype
- **Priority:** P2 | **Requirement:** `ImageUint8Array`
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR.
- **Test data:** Один SVG в четырёх вариантах: с BOM, с начальными пробелами, с комментарием, с doctype. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Chrome. Демо-страница свежезагружена, картинки загружены.
- **Steps:** Декодировать четыре варианта с типом `image/svg+xml`.
- **Expected:** Все декодируются.
- **Postconditions:** Значения компонента и страницы не изменились.
- **Evidence:** `naturalWidth`.

## RSP — Адаптивность

### [TC-RSP-001] Ширина 1024–320 px
- **Priority:** P2 | **Requirement:** Адаптивность
- **Environment:** HeadlessChrome, ширины из шагов, DPR 1, светлая тема, LTR.
- **Test data:** Вся демо-страница. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Демо-страница свежезагружена, картинки загружены.
- **Steps:** 1024, 768, 375, 320 px.
- **Expected:** Нет горизонтальной прокрутки.
- **Postconditions:** Вернуть 1440×900; значения компонента не изменились.
- **Evidence:** Скриншоты.

### [TC-RSP-002] Пропорции фото в узкой ячейке
- **Priority:** P2 | **Requirement:** `size`, `coordinator`
- **Environment:** HeadlessChrome, ширина 390 px.
- **Test data:** Фото 300×500 и 600×400 в ячейках демо. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Ширина 390 px. Демо-страница свежезагружена, картинки загружены.
- **Steps:** Прочитать `background-size` и `object-fit`.
- **Expected:** Пропорции не искажаются.
- **Postconditions:** Вернуть 1440×900; значения компонента не изменились.
- **Evidence:** Вычисленные стили.

## A11Y — Доступность

### [TC-A11Y-001] `role`, `alt`, `aria-hidden`
- **Priority:** P1 | **Requirement:** WCAG 1.1.1
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR; дерево доступности, без скринридера.
- **Test data:** Все изображения страницы. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Демо-страница свежезагружена, картинки загружены.
- **Steps:** Обойти все изображения.
- **Expected:** Есть имя или элемент скрыт.
- **Postconditions:** Значения компонента и страницы не изменились.
- **Evidence:** DOM.

### [TC-A11Y-002] `prefers-reduced-motion`
- **Priority:** P2 | **Requirement:** WCAG 2.3.3
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR, эмуляция `prefers-reduced-motion: reduce`.
- **Test data:** Фикстуры с переходами. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Эмуляция reduce. Демо-страница свежезагружена, картинки загружены.
- **Steps:** Прочитать длительность переходов.
- **Expected:** Переходы отключены.
- **Postconditions:** Отключить эмуляцию `reduce`.
- **Evidence:** Стиль.

### [TC-A11Y-003] PDF и ARIA
- **Priority:** P1 | **Requirement:** WCAG 1.1.1, 4.1.2
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR; дерево доступности, без скринридера.
- **Test data:** Два PDF: URL `/image-demo.pdf` и PDF-файл. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Два PDF. Демо-страница свежезагружена, картинки загружены.
- **Steps:** Прочитать атрибуты корня и `<object>`.
- **Expected:** Просмотрщик не скрыт и имеет имя.
- **Postconditions:** Значения компонента и страницы не изменились.
- **Evidence:** DOM.

## LOG — Ошибки и сеть

### [TC-LOG-001] Консоль
- **Priority:** P1 | **Requirement:** Стабильность
- **Environment:** HeadlessChrome, 1440×900, DPR 1, светлая тема, LTR; все сценарии прогона.
- **Test data:** Все фикстуры страницы. Режим данных: статические демо-пропы, внешние картинки `picsum.photos`; бэкенд не нужен.
- **Preconditions:** Весь прогон. Демо-страница свежезагружена, картинки загружены.
- **Steps:** Собрать ошибки и предупреждения.
- **Expected:** Ошибок нет.
- **Postconditions:** Ошибки и предупреждения записаны; состояние страницы не меняется.
- **Evidence:** Консоль.
