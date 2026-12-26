# Спецификация тестирования: `InputFileDropzone` (`D1InputFileDropzone`)

- **Компонент:** `D1InputFileDropzone` (`packages/d1/src/components/Ui/InputFileDropzone/D1InputFileDropzone.vue`) ← `InputFileDropzone` (`packages/constructor/src/constructors/InputFileDropzone/`)
- **Демо-страница:** `http://127.0.0.1:4175/component-input-file-dropzone` (`packages/demo/src/pages/components/DemoInputFileDropzonePage.vue`)
- **Браузерная матрица:** Google Chrome (`channel: 'chrome'`, полная матрица + `axe-core` + контраст + rAF + `prefers-reduced-motion` + `forced-colors`), Mozilla Firefox (ключевые VIS/INT/BND/RSP/LOG), WebKit (ключевые VIS/INT/BND/RSP/LOG). *iOS Simulator (`xcrun simctl`) недоступен.*
- **Примечание по обёртке демо:** `packages/demo/index.html` вызывает уведомление Quirks Mode в Firefox; `D1Group` (`h4`) внутри `D1Page` (`h1`) вызывает `heading-order` в `axe-core` на оболочке демо-страницы. Внутри самого `D1InputFileDropzone` требуется `0` нарушений `axe-core` в Light и Dark.

---

## VIS — Визуальный рендеринг

### [TC-VIS-001] Light Theme (`1440×900`)
- Priority: P0
- Environment: Chrome, Firefox, WebKit
- Steps: Открыть демо-страницу, дождаться `networkidle` и `document.fonts.ready`, проверить отсутствие горизонтального переполнения и корректный рендеринг всех экземпляров `D1InputFileDropzone`.
- Expected: Все зоны отображаются с пунктирной рамкой, метками, сообщениями и иконками без клиппинга и наложений.
- Evidence: `screenshots/TC-VIS-001-chrome-light-1440x900.png`.

### [TC-VIS-002] Dark Theme (`.d1-dark`, `1440×900`)
- Priority: P0
- Environment: Chrome, Firefox, WebKit
- Steps: Включить `.d1-dark` на `html`, проверить читаемость поверхностей, рамок, иконок и текстов.
- Expected: Нет невидимого текста, корректные тёмные токены и рамки.
- Evidence: `screenshots/TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] RTL направление (`dir="rtl"`, `1440×900`)
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps: Переключить `dir="rtl"` на `html` и проверить локальный контейнер `ifd-unicode-rtl`.
- Expected: Выравнивание лейблов, иконок и сообщений зеркально, без переполнения и наложений.
- Evidence: `screenshots/TC-VIS-003-chrome-rtl-1440x900.png`.

### [TC-VIS-004] Варианты с иконкой, `dropzoneLabel`, `dropzoneDescription`, `required`, `textDropzone`, `dropzoneAttrs`
- Priority: P1
- Environment: Chrome
- Steps: Проверить `ifd-rich`, `ifd-text-dropzone`, `ifd-dropzone-attrs`, `ifd-no-label`.
- Expected: Отображаются иконка, обязательный маркер, `dropzoneLabel`, `dropzoneDescription`, кастомный `textDropzone` (без `#default` слота), и проброшенные атрибуты `data-dropzone-custom="enabled"`.
- Evidence: `screenshots/TC-VIS-004-chrome-variants-closeup.png`.

### [TC-VIS-005] Пользовательские слоты `#label` и `#default`
- Priority: P1
- Environment: Chrome
- Steps: Проверить `ifd-slots` с именованным слотом `#label` (`ifd-slot-label`) и слотом `#default` (`ifd-slot-default`).
- Expected: Оба слота корректно отрендерены, `textDropzone` не дублируется поверх `#default`.
- Evidence: `screenshots/TC-VIS-005-chrome-slots-closeup.png`.

### [TC-VIS-006] Состояния (`validation`/`warning`, `disabled`, `readonly`, `forceShowMessage`, `skeleton`)
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps: Проверить `ifd-validation`, `ifd-disabled`, `ifd-readonly`, `ifd-disabled-validation`, `ifd-skeleton`.
- Expected: Сообщения валидации/предупреждения, приглушение `disabled`, блокировка `readonly` и скелетон отображаются корректно.
- Evidence: `screenshots/TC-VIS-006-chrome-states-closeup.png`.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Выбор файлов (`accept`, `multiple`, `maxFileSize: 512`), `@add`, `@reject`, очистка лога
- Priority: P0
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Загрузить валидный `small.txt` (10 B) в `ifd-basic`.
  2. Загрузить слишком большой `large.txt` (600 B).
  3. Загрузить смешанный пакет `[ok.txt (128 B), big.txt (700 B)]`.
  4. Нажать `ifd-clear-log`.
- Expected: Шаг 1 → `@add` (`small.txt (10 B)`), Шаг 2 → `@reject` (`large.txt (600 B)`), Шаг 3 → `@add` только `ok.txt`, `@reject` только `big.txt`, Шаг 4 → лог сброшен (`eventCount === 0`).
- Evidence: DOM-значения `ifd-files-val`, `ifd-rejected-val`, `ifd-event-log`, `ifd-event-count`.

### [TC-INT-002] Фильтрация `accept` и одиночный режим `multiple: false` (`ifd-rich`)
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps: Загрузить несовместимый `script.exe` (application/octet-stream) и затем валидный `id.txt` (text/plain) в `ifd-rich` (`accept="image/png,image/jpeg,.txt"`, `multiple: false`).
- Expected: `script.exe` отфильтрован (не попадает в `ifd-single-val`), `id.txt` принимается; атрибут `multiple` отсутствует на `<input>`.
- Evidence: Значения `ifd-single-val` и атрибуты `<input>`.

### [TC-INT-003] Drag-and-Drop (`dragenter`/`dragleave`/`drop`) и rAF-анимация
- Priority: P1
- Environment: Chrome
- Steps: Запустить `requestAnimationFrame`-сэмплирование до `dragenter` с `DataTransfer` (файл `dragged.txt`), проверить наличие `d1-dropzone--enter`, смену `border-color`/`background-image`, затем `dragleave` (снятие класса), затем `dragenter` + `drop` с `dragged.txt` (64 B).
- Expected: `d1-dropzone--enter` добавляется на `dragenter` и снимается на `dragleave`/`drop`; `drop` добавляет `dragged.txt` в `ifd-files-val`; rAF фиксирует кадры перехода без NaN/сбоев.
- Evidence: Лог rAF-сэмплов + `screenshots/TC-INT-003-chrome-dragenter.png`.

### [TC-INT-004] Динамические переключатели (`validation`, `disabled`, `forceShowMessage`)
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Нажать `ifd-toggle-validation` и проверить снятие сообщения валидации и `aria-invalid`.
  2. Нажать снова — сообщение и `aria-invalid="true"` возвращаются.
  3. Нажать `ifd-toggle-disabled` — проверить `disabled` и `.d1-inputFileDropzone--disabled`.
  4. Нажать `ifd-toggle-force-show` — проверить видимость сообщения валидации на `ifd-disabled-validation`.
- Expected: Все динамические состояния и ARIA-атрибуты синхронно обновляются.
- Evidence: Атрибуты и видимый текст до/после каждого переключения.

### [TC-INT-005] Защищённые состояния (`disabled` и `readonly`)
- Priority: P1
- Environment: Chrome
- Steps: Попытаться отправить `dragenter`/`drop`/`change` на `ifd-disabled` (при `disabled: true`) и `ifd-readonly`.
- Expected: `d1-dropzone--enter` не добавляется, `ifd-blocked-count` остаётся `0`, `<input>` имеет атрибут `disabled`.
- Evidence: `ifd-blocked-count`, `disabled`, классы dropzone.

### [TC-INT-006] Expose API `open()`
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps: Перехватить `HTMLInputElement.prototype.click` на инпуте внутри `ifd-slots`, нажать кнопку `ifd-btn-open`.
- Expected: `ifd-open-called` становится `true`, нативный `click()` на `<input type="file">` реально вызван (`>= 1`).
- Evidence: `ifd-open-called` и счётчик перехваченного `click()`.

---

## BND — Граничные значения и безопасность

### [TC-BND-001] Границы `maxFileSize`: `0`, `512` (ровно) и `513` (+1)
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. В `ifd-zero-max` (`maxFileSize: 0`) загрузить `empty.txt` (0 B) и `one.txt` (1 B).
  2. В `ifd-basic` (`maxFileSize: 512`) загрузить `exact.txt` (512 B) и `over.txt` (513 B).
- Expected: `0` B принят, `1` B отклонён; `512` B принят, `513` B отклонён.
- Evidence: Значения `ifd-zero-accepted`, `ifd-zero-rejected`, `ifd-files-val`, `ifd-rejected-val`.

### [TC-BND-002] Длинный неразрывный текст, узкий контейнер `260px`, Unicode/emoji/RTL
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps: Проверить `ifd-narrow`, `ifd-long-text`, `ifd-unicode-rtl` на горизонтальное переполнение (`scrollWidth <= clientWidth + 1`).
- Expected: Текст переносится без выхода за границы контейнера.
- Evidence: Измерения `scrollWidth`/`clientWidth` + `screenshots/TC-BND-002-chrome-long-rtl.png`.

### [TC-BND-003] XSS-экранирование (дефолтный `hasHtmlCode=false`)
- Priority: P1
- Environment: Chrome
- Steps: Проверить `ifd-xss` на отсутствие внедрённых `<img>`, `<script>`, `<svg onload>`, `<b>` внутри текстовых контейнеров и сохранение буквальных строк.
- Expected: Все теги экранированы как обычный текст, 0 XSS-элементов.
- Evidence: DOM-проверка `ifd-xss`.

### [TC-BND-004] Жизненный цикл `v-if` (unmount/remount)
- Priority: P2
- Environment: Chrome
- Steps: Нажать `ifd-toggle-mount` (unmount), убедиться в отсутствии `ifd-conditional` и ошибок, нажать снова (remount), убедиться что `ifd-conditional` снова в DOM и принимает файл.
- Expected: `countUnmounted === 0`, `countRemounted === 1`, 0 ошибок.
- Evidence: Счётчики и консоль.

---

## RSP — Адаптивность

### [TC-RSP-001] Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps: Изменить viewport по каждому разрешению, проверить отсутствие горизонтального переполнения страницы и компонентов `D1InputFileDropzone`.
- Expected: `scrollWidth <= clientWidth + 1` на всех разрешениях.
- Evidence: `screenshots/TC-RSP-001-chrome-375x812.png`.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- Priority: P1
- Environment: Chrome
- Steps: Установить viewport `320×568`, проверить горизонтальный скролл и переполнение всех `D1InputFileDropzone`.
- Expected: `scrollWidth <= 320`, элементы не обрезаны.
- Evidence: `screenshots/TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] `axe-core` в Light и Dark темах
- Priority: P0
- Environment: Chrome
- Steps: Запустить `axe.run()` на странице и отфильтровать нарушения по `D1InputFileDropzone` и обёртке демо.
- Expected: `0` нарушений внутри `D1InputFileDropzone` в Light и Dark. Допускается предсуществующее `heading-order` на оболочке демо.
- Evidence: JSON-результат `axe-core`.

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light и Dark)
- Priority: P0
- Environment: Chrome
- Steps: Вычислить контраст между foreground (с учётом `opacity`!) и эффективным фоном для: label, dropzone label, dropzone description, helper, validation, warning в Light и Dark.
- Expected: Все обычные тексты имеют контраст `>= 4.5:1`.
- Evidence: Числовые коэффициенты контраста.

### [TC-A11Y-003] Семантика ARIA, связь `<label for>`, клавиатура `:focus-visible`, цели `>= 24×24px`
- Priority: P0
- Environment: Chrome
- Steps:
  1. Проверить `role="group"`, `aria-labelledby`, `<label for>` ↔ `<input id>`, `aria-describedby`, `aria-invalid` на `ifd-basic` и `ifd-validation`.
  2. Проверить `ifd-no-label`: `aria-labelledby` отсутствует, висячих `for` нет.
  3. Сфокусировать `<input type="file">` клавиатурой (`Tab` / `focus-visible`) и проверить outline dropzone.
  4. Измерить габариты интерактивной зоны.
- Expected: Все ARIA-связи валидны, `:focus-visible` рисует видимый `outline >= 2px`, размер области `>= 24×24px`.
- Evidence: Снятые атрибуты, стили и размеры.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 text spacing
- Priority: P1
- Environment: Chrome
- Steps:
  1. Проверить `transition-duration` при `reducedMotion: 'reduce'`.
  2. Проверить рендеринг при `forcedColors: 'active'` и снять скриншот.
  3. Применить интервалы WCAG 1.4.12 (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`) на `640px` и проверить отсутствие переполнения.
- Expected: `transition-duration: 0s`, контрастный high-contrast контур, отсутствие горизонтального переполнения.
- Evidence: `screenshots/TC-A11Y-004-chrome-forced-colors.png`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror`, неудавшиеся сетевые запросы
- Priority: P0
- Environment: Chrome, Firefox, WebKit
- Steps: Собирать `console.error`, `pageerror` и `requestfailed` / HTTP ≥ 400 на протяжении всего прогона в каждом движке.
- Expected: `0` console errors, `0` pageerrors, `0` failed requests. (В Firefox допускается предсуществующее предупреждение Quirks Mode из `packages/demo/index.html`.)
- Evidence: Агрегированные логи по каждому движку.
