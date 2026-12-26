# Спецификация визуального и функционального тестирования: `InputFileItem` (`D1InputFileItem`)

- **Целевой компонент:** `D1InputFileItem` (`packages/d1/src/components/Ui/InputFileItem/D1InputFileItem.vue`) ← `InputFileItem` (`packages/constructor/src/constructors/InputFileItem/`)
- **URL стенда:** `http://127.0.0.1:4175/component-input-file-item` (`packages/demo/src/pages/components/DemoInputFileItemPage.vue`)
- **Браузерная матрица:** Google Chrome (Blink, полный прогон + `axe-core` + контраст + motion + `forced-colors` + `prefers-reduced-motion` + WCAG 1.4.12), Mozilla Firefox (Gecko), WebKit. *iOS Simulator (`xcrun simctl`) недоступен в текущем окружении.*
- **Категории:** `VIS`, `INT`, `BND`, `RSP`, `A11Y`, `LOG`.

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Базовый рендеринг в светлой теме (Light, `1440×900`)
- Приоритет: P0
- Окружение: Chrome, Firefox, WebKit (`1440×900`)
- Предусловия: Страница `/component-input-file-item` загружена, шрифты готовы (`document.fonts.ready`).
- Шаги: Проверить отображение всех `D1InputFileItem`, отсутствие горизонтального переполнения, корректную загрузку SVG-миниатюр и иконок.
- Ожидаемый результат: Все элементы рендерятся без наложений, обрезаний и переполнения; миниатюры видны; иконки загружены.
- Доказательства: `TC-VIS-001-chrome-light-1440x900.png`.

### [TC-VIS-002] Рендеринг в тёмной теме (Dark, `.d1-dark`, `1440×900`)
- Приоритет: P1
- Окружение: Chrome, Firefox, WebKit (`1440×900`)
- Шаги: Активировать `.d1-dark` на корневом контейнере и дождаться перерисовки стилей.
- Ожидаемый результат: Все поверхности, границы, подписи, статусы и кнопки читаемы, без артефактов светлой темы.
- Доказательства: `TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] Рендеринг в режиме RTL (`dir="rtl"`, `1440×900`)
- Приоритет: P1
- Окружение: Chrome, Firefox, WebKit (`1440×900`)
- Шаги: Установить `dir="rtl"` на `document.documentElement` (и проверить изолированный `ifi-rtl-item`).
- Ожидаемый результат: Миниатюра, текст, подпись и кнопки действий зеркально выровнены без наложений и обрезаний.
- Доказательства: `TC-VIS-003-chrome-rtl-1440x900.png`.

### [TC-VIS-004] Внешний вид режимов `list`, `compact`, `tile` и всех статусов
- Приоритет: P0
- Окружение: Chrome (`1440×900`)
- Шаги: Проверить `list` (`idle`, `uploading` determinate/indeterminate/boolean, `loading: { visible: false }`, `uploaded`, `error`), `compact` (`idle`, `uploading`, `uploaded`, `error`, `readonly`), `tile` (`idle`, `uploading`, `uploaded`, `error`, `readonly`).
- Ожидаемый результат: Линейный прогресс в `list`, круговой в `compact`/`tile`; `loading: true` активирует `uploading`; `loading: { visible: false, value: 50 }` остаётся `idle`; иконки статусов `uploaded`/`error` отображаются корректно.
- Доказательства: `TC-VIS-004-chrome-appearances-closeup.png`.

### [TC-VIS-005] Наложение действий в режиме `tile` (`hover` и `:focus-within`)
- Приоритет: P1
- Окружение: Chrome (`1440×900`)
- Шаги: Проверить исходную прозрачность `.d1-inputFileItem__actions` (`opacity: 0`, `pointer-events: none`), навести курсор на `ifi-tile` и сфокусировать кнопку через клавиатуру.
- Ожидаемый результат: При `hover` и `:focus-within` оверлей действий становится видимым (`opacity: 1`, `pointer-events: auto`), кнопки контрастны и кликабельны.
- Доказательства: `TC-VIS-005-chrome-tile-hover-closeup.png`.

### [TC-VIS-006] Состояния `selected`, `focus`, `disabled`, `readonly`, `palette` и `D1Skeleton`
- Приоритет: P1
- Окружение: Chrome (`1440×900`)
- Шаги: Проверить визуальное отличие `selected`, `focus`, `selected + disabled`, `skeleton` и палитр `blue`, `emerald`, `red`, `amber`.
- Ожидаемый результат: Все модификаторы применяются и визуально различимы; `skeleton` корректно скрывает реальное содержимое через `D1Skeleton`.
- Доказательства: `TC-VIS-006-chrome-states-palettes-closeup.png`.

### [TC-VIS-007] Пользовательские тексты, иконки, переопределение `image` и диалоги `Crop` / `Confirm Delete`
- Приоритет: P1
- Окружение: Chrome (`1440×900`)
- Шаги: Проверить `ifi-custom-texts`, `ifi-no-crop`, `ifi-image-override`, открыть диалог кадрирования и диалог подтверждения удаления.
- Ожидаемый результат: Кастомные тексты и иконки отображаются; при `crop="false"` кнопка кадрирования отсутствует; `image` перекрывает иконку бинарного файла; оба диалога корректно открываются и отрисовываются.
- Доказательства: `TC-VIS-007-chrome-crop-dialog.png`, `TC-VIS-008-chrome-delete-dialog.png`.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Немедленное удаление (`confirmDelete: false`) и повтор (`retry`) во всех режимах
- Приоритет: P0
- Окружение: Chrome, Firefox, WebKit
- Шаги: Кликнуть `delete` на `ifi-list-error`, `retry` на `ifi-list-error`, `retry` на `ifi-compact-error`, навести и кликнуть `delete` на `ifi-tile` и `retry` на `ifi-tile-error`.
- Ожидаемый результат: Каждое действие отправляет соответствующее событие с ожидаемым именем файла в `ifi-event-log` и инкрементирует счётчик.

### [TC-INT-002] Диалог подтверждения удаления (`confirmDelete: true`): отмена и подтверждение
- Приоритет: P0
- Окружение: Chrome, Firefox, WebKit
- Шаги: Кликнуть кнопку удаления на `ifi-confirm-delete`; убедиться, что диалог открыт; нажать отмену/Escape (проверить, что `delete` не отправлен); открыть снова и подтвердить `OK`.
- Ожидаемый результат: Диалог имеет `role="dialog"` и `aria-labelledby`; отмена не вызывает `delete`; подтверждение вызывает `delete` с `confirm-delete-me.pdf` и закрывает диалог.

### [TC-INT-003] Диалог кадрирования (`crop: true`), обновление внешнего `crop` и сохранение
- Приоритет: P1
- Окружение: Chrome, Firefox, WebKit
- Шаги: Нажать `Update External Crop`, проверить `Inspect Expose`; открыть диалог кадрирования на `ifi-crop-image`, нажать `OK`.
- Ожидаемый результат: Внешние координаты синхронизируются с `getCrop()` (`[20,20,20,20]`), при сохранении отправляется событие `crop` с координатами.

### [TC-INT-004] Динамические переключатели `disabled`, `readonly`, `selected` и `status`
- Приоритет: P1
- Окружение: Chrome, Firefox, WebKit
- Шаги: На `ifi-state-toggle` последовательно переключить `disabled`, `readonly`, `selected` и проциклировать `status` (`idle` → `uploading` → `uploaded` → `error` → `idle`).
- Ожидаемый результат: При `disabled` кнопки заблокированы; при `readonly` блок `.d1-inputFileItem__actions` удаляется из DOM; `selected` добавляет `--selected`; статусы корректно переключают прогресс, `aria-busy`, подпись и кнопку `retry`.

### [TC-INT-005] Программный Expose API (`getFile`, `getStatus`, `getCrop`, `delete`, `retry`)
- Приоритет: P1
- Окружение: Chrome, Firefox, WebKit
- Шаги: Нажать `Inspect Expose`, `Call delete()`, `Call retry()`.
- Ожидаемый результат: `ifi-expose-readout` показывает `file=invoice-2026.pdf, status=error, crop=[10,15,10,15]` (или актуальные координаты); `delete()` и `retry()` отправляют соответствующие события.

### [TC-INT-006] Плавность анимаций (rAF) при открытии/закрытии диалога и `hover` в `tile`
- Приоритет: P2
- Окружение: Chrome
- Шаги: Запустить сэмплирование `requestAnimationFrame` при наведении на `ifi-tile` и при открытии/закрытии диалога удаления.
- Ожидаемый результат: Нет `NaN`/скачков/залипших переходных состояний; после завершения таймера конечные `opacity`, `pointer-events` и геометрия валидны.

---

## BND — Граничные значения и безопасность

### [TC-BND-001] Пустой `value`, `size: 0`, длинное неразрывное имя, Unicode/эмодзи и RTL-имя
- Приоритет: P1
- Окружение: Chrome, Firefox, WebKit
- Шаги: Проверить `ifi-empty-value`, `ifi-zero-size`, `ifi-long-unbroken`, `ifi-unicode`, `ifi-rtl-item` и `ifi-narrow` (`260px`).
- Ожидаемый результат: Компонент не падает при отсутствии `value`; `size: 0` форматируется корректно; длинное имя не вызывает горизонтальное переполнение контейнера; Unicode/эмодзи/арабский текст отображаются корректно.

### [TC-BND-002] XSS-экранирование имени файла
- Приоритет: P0
- Окружение: Chrome
- Шаги: Проверить `ifi-xss` с именем `<img src=x onerror=window.__ifiXss=1>.pdf`.
- Ожидаемый результат: `window.__ifiXss === undefined`, строка отображается буквально, внутри `.d1-inputFileItem__label` `0` элементов `<img>`.

### [TC-BND-003] Жизненный цикл `v-if` (unmount / remount)
- Приоритет: P1
- Окружение: Chrome
- Шаги: Нажать `Unmount FileItem`, убедиться, что элемент удалён; нажать `Mount FileItem`, убедиться, что элемент снова смонтирован без ошибок консоли.
- Ожидаемый результат: Чистое размонтирование и повторное монтирование, `0` ошибок в консоли.

---

## RSP — Адаптивность

### [TC-RSP-001] Матрица разрешений `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`
- Приоритет: P1
- Окружение: Chrome, Firefox, WebKit
- Шаги: Изменить viewport на каждое разрешение и проверить `document.documentElement.scrollWidth <= window.innerWidth + 1` и отсутствие выхода `D1InputFileItem` за пределы ширины экрана.
- Ожидаемый результат: Горизонтального переполнения страницы и компонентов нет.
- Доказательства: `TC-RSP-001-chrome-375x812.png`.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- Приоритет: P1
- Окружение: Chrome (`320×568`)
- Шаги: Проверить отсутствие горизонтальной прокрутки и читаемость/клики кнопок действий.
- Ожидаемый результат: `scrollWidth <= 321`, элементы не обрезаны и не перекрываются.
- Доказательства: `TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light & Dark)
- Приоритет: P0
- Окружение: Chrome
- Шаги: Запустить `axe.run()` на странице в Light и Dark темах, отделив нарушения внутри `.d1-inputFileItem` от обёртки демо-страницы (`heading-order`).
- Ожидаемый результат: **`0` нарушений `axe-core` внутри `D1InputFileItem`** в Light и Dark.

### [TC-A11Y-002] Контрастность текста и подписей (WCAG 1.4.3, Light & Dark)
- Приоритет: P0
- Окружение: Chrome
- Шаги: Вычислить контраст `label` и `caption` относительно эффективного фона для состояний `idle`, `uploaded`, `error`, `selected`, `disabled`.
- Ожидаемый результат: Нормальный активный текст и подписи имеют контраст `>= 4.5:1` в Light и Dark.

### [TC-A11Y-003] ARIA-семантика, клавиатурная навигация, `:focus-visible` и размер целей (WCAG 2.4.7, 2.5.8)
- Приоритет: P0
- Окружение: Chrome
- Шаги: Проверить `aria-busy` на `uploading`, `aria-disabled` на `disabled`, `aria-label` на кнопках, размер кнопок `buttonCrop`/`buttonDelete`/`buttonRetry` (`>= 24×24px`), переход `Tab`/`Shift+Tab`, открытие/закрытие диалога по `Enter`/`Escape` и возврат фокуса.
- Ожидаемый результат: Все атрибуты корректны; кнопки имеют размер `>= 24×24px`; индикатор `:focus-visible` видим; фокус возвращается на триггер после закрытия диалога.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 (text spacing)
- Приоритет: P1
- Окружение: Chrome
- Шаги: Проверить эмуляцию `prefers-reduced-motion: reduce`, `forced-colors: active` и применение пользовательских отступов текста (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`).
- Ожидаемый результат: Читаемость и структура сохраняются, нет обрезаний и горизонтального переполнения.
- Доказательства: `TC-A11Y-004-chrome-forced-colors.png`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сеть во всех браузерах
- Приоритет: P0
- Окружение: Chrome, Firefox, WebKit
- Шаги: Собирать `console` (`error`/`warning`), `pageerror` и неудачные сетевые запросы (`status >= 400` / `requestfailed`) на всём протяжении прогона.
- Ожидаемый результат: `0` ошибок консоли, `0` `pageerror`, `0` failed requests во всех 3 движках (предупреждение Quirks Mode в Firefox от `packages/demo/index.html` фиксируется как предсуществующее примечание обёртки).
