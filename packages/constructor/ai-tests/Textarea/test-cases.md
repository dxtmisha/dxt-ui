# Тестовая спецификация: `Textarea` (`D1Textarea`)

- **Компонент:** `D1Textarea` ([D1Textarea.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Textarea/D1Textarea.vue)) ← `Textarea` ([Textarea.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Textarea/Textarea.ts), [TextareaDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Textarea/TextareaDesign.tsx))
- **Демо-стенд:** `http://127.0.0.1:4173/component-textarea` ([DemoTextareaPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTextareaPage.vue))
- **Целевая матрица браузеров:** Google Chrome (Blink), Mozilla Firefox (Gecko), WebKit, встроенный интерактивный браузер.

---

## Матрица покрытия контракта

| Область контракта | Тест-кейсы |
|---|---|
| Внешние виды (`classic`, `filled`, `outlined`, `tonal`, `boxed`, `basic`), палитры, размеры, выравнивание | `TC-VIS-001`, `TC-VIS-002`, `TC-VIS-003`, `TC-VIS-005` |
| Слоты (`#leading`, `#trailing`, `#prefix`, `#suffix`, `#caption`, `#label`) и пропы (`prefix`, `suffix`, `caption`) | `TC-VIS-004` |
| `fieldSizing` (`content` / `fixed`), `textareaAttrs`, `rows`, `cols`, `wrap` | `TC-VIS-006`, `TC-INT-003` |
| Двусторонняя привязка `v-model`, ввод, `Enter`, замена выделения, очистка и повторный ввод | `TC-INT-001` |
| Авторазмер `autosize=true` (рост и сжатие) и фиксированная высота `autosize=false` (скролл) | `TC-INT-002`, `TC-INT-003` |
| Кнопка очистки `cancel` (`auto`, `always`, `none`), возврат фокуса | `TC-INT-004` |
| Счётчик `counter-show`, `minlength`, `maxlength`, `validation-code`, `validation-message`, `warning` | `TC-INT-005`, `TC-VIS-006` |
| Интеграция с `<form>` и `<D1Form>` (`FieldFormInclude`), валидация, submit, reset | `TC-INT-006` |
| Expose API (`getValue`, `value`, `setValue`, `clear`, `checkValidity`, `isChanged`, `getValidationMessage`, `toFocus`) | `TC-INT-007` |
| События (`@focus`, `@blur`, `@input`, `@input-lite`, `@change`, `@change-lite`, `@update:value`, `@update:model-value`) | `TC-INT-008` |
| Защищённые и динамические состояния (`disabled`, `readonly`, `loading`, `skeleton`, `focus`, `selected`, `warning`) | `TC-INT-009` |
| Нативная IME-композиция (`compositionstart` / `compositionupdate` / `compositionend`, вьетнамский и японский) | `TC-INT-010` |
| Граничные значения (`""`, `"0"`, `"   "`, `undefined`, длинный текст, Unicode/Emoji, узкий `240px`), XSS, `v-if` lifecycle | `TC-BND-001`, `TC-BND-002`, `TC-BND-003` |
| Адаптивность (`1920x1080`..`320x568`) | `TC-RSP-001`, `TC-RSP-002` |
| Доступность (WCAG 2.2 AA, `axe-core` Light/Dark, контраст, ARIA, Tab/`:focus-visible`, 24×24 target, `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12) | `TC-A11Y-001`, `TC-A11Y-002`, `TC-A11Y-003`, `TC-A11Y-004` |
| Консоль, `pageerror`, сетевые запросы | `TC-LOG-001` |

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Базовый рендеринг Light Theme (1440×900)
- **Приоритет:** P1 | **Окружение:** Chrome, Firefox, WebKit, встроенный браузер (`1440×900`, Light, LTR)
- **Шаги:** Открыть `/component-textarea`, дождаться загрузки шрифтов и рендера всех 14 групп.
- **Ожидаемый результат:** Все 60 `<textarea>` отрисованы без горизонтального переполнения (`scrollWidth <= clientWidth`), без сломанных ассетов.

### [TC-VIS-002] Рендеринг Dark Theme (`.d1-dark`, 1440×900)
- **Приоритет:** P1 | **Окружение:** Chrome, Firefox, WebKit, встроенный браузер (`1440×900`, Dark, LTR)
- **Шаги:** Включить `.d1-dark` на `document.documentElement`, проверить все варианты и статусы.
- **Ожидаемый результат:** Тёмные поверхности, границы, лейблы, иконки и сообщения ошибок/предупреждений читаемы и контрастны.

### [TC-VIS-003] Рендеринг RTL (`dir="rtl"`, 1440×900)
- **Приоритет:** P1 | **Окружение:** Chrome, Firefox, WebKit, встроенный браузер (`1440×900`, Light, RTL)
- **Шаги:** Установить `dir="rtl"` на `document.documentElement`, проверить лейблы, иконки, кнопку очистки, выравнивание текста и вырез границы `outlined`.
- **Ожидаемый результат:** Все элементы и отступы зеркально адаптируются без наложений и обрезания.

### [TC-VIS-004] Слоты и пропы `prefix`, `suffix`, `caption`, `leading`, `trailing`, `label`
- **Приоритет:** P1 | **Окружение:** Chrome (`1440×900`, Light/Dark)
- **Шаги:** Осмотреть группу `All Slots (#leading, #trailing, #prefix, #suffix, #caption, #label)`.
- **Ожидаемый результат:** `prefix`, `suffix`, `caption`, `leading`, `trailing` и `label` не перекрывают текст `<textarea>`.

### [TC-VIS-005] Варианты внешнего вида, палитры, `width` и `block`
- **Приоритет:** P2 | **Окружение:** Chrome, Firefox, WebKit (`1440×900`)
- **Шаги:** Осмотреть группу `Appearances, Palettes & Layout`.
- **Ожидаемый результат:** Все 6 вариантов (`classic`, `filled`, `outlined`, `tonal`, `boxed`, `basic`), палитры и `width="260px"` отображаются корректно без непреднамеренного усечения лейблов.

### [TC-VIS-006] Применение пропа `field-sizing` и сообщений валидации/предупреждения
- **Приоритет:** P1 | **Окружение:** Chrome, Firefox, WebKit (`1440×900`)
- **Шаги:** Проверить DOM и computed-стили `<textarea data-textarea-inner="yes">` (с `field-sizing="content"`), а также карточки группы `Counter, Messages, Validation & Warning`.
- **Ожидаемый результат:** `field-sizing` применяется как CSS-свойство (`style="field-sizing: ..."`), без невалидного HTML-атрибута `fieldsizing`; сообщения валидации, предупреждения, счётчик и HTML-подсказка отображаются корректно.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Реальный ввод, `Enter`, замена выделения, очистка и немедленный повторный ввод (`v-model`)
- **Приоритет:** P0 | **Окружение:** Chrome, Firefox, WebKit, встроенный браузер
- **Шаги:** В `Controlled Textarea` выделить текст, ввести многострочный текст через клавиатуру + `Enter`, нажать кнопку `Clear`, затем сразу ввести новый текст.
- **Ожидаемый результат:** Значение `<textarea>` и live-индикатор `Model Value` синхронны на каждом шаге.

### [TC-INT-002] Автоматическое изменение высоты (`autosize=true`)
- **Приоритет:** P1 | **Окружение:** Chrome, Firefox, WebKit, встроенный браузер
- **Шаги:** Измерить высоту `Autosize Enabled (default)`, ввести 10 строк через `Enter`, измерить высоту, удалить до 1 строки, снова измерить высоту.
- **Ожидаемый результат:** Высота растёт при добавлении строк и уменьшается до минимальной при удалении.

### [TC-INT-003] Фиксированная высота и прокрутка (`autosize=false, rows=4`)
- **Приоритет:** P1 | **Окружение:** Chrome, Firefox, WebKit, встроенный браузер
- **Шаги:** В `Fixed Height (autosize=false, rows=4)` ввести 12 строк текста, измерить `height`, `clientHeight`, `scrollHeight`, `overflowY`, прокрутить колесом мыши (`wheel(0, 200)`).
- **Ожидаемый результат:** Высота остаётся фиксированной (`128px`), а переполненный контент доступен для прокрутки колесом мыши и скроллбаром (`overflow-y: auto`, `scrollTop > 0`).

### [TC-INT-004] Кнопка очистки `cancel` (`auto`, `always`, `none`) и возврат фокуса
- **Приоритет:** P1 | **Окружение:** Chrome, Firefox, WebKit, встроенный браузер
- **Шаги:** В `Clearable (cancel=auto)` нажать `[data-event-type="cancel"]`, проверить очистку, фокус на `<textarea>` и немедленный ввод текста с клавиатуры; проверить отсутствие кнопки при `cancel="none"`.
- **Ожидаемый результат:** Поле очищается, фокус возвращается на `<textarea>`, последующий ввод работает без повторного клика.

### [TC-INT-005] Счётчик, `minlength` (blur + live recovery) и `maxlength`
- **Приоритет:** P1 | **Окружение:** Chrome
- **Шаги:** В `Counter & Length Limits (5..80)` очистить поле, ввести 3 символа (`abc`), снять фокус, проверить ошибку и `aria-invalid="true"`, дописать 2 символа (`de`), проверить снятие ошибки, затем ввести 85 символов.
- **Ожидаемый результат:** При `< 5` символов на blur появляется ошибка `tooShort` и `aria-invalid="true"`, при достижении 5 символов ошибка снимается в реальном времени, при вводе 85 символов длина ограничивается `80` и счётчик показывает `80 / 80`.

### [TC-INT-006] Интеграция с `<D1Form>` и `<form>` (`FieldFormInclude`)
- **Приоритет:** P1 | **Окружение:** Chrome, встроенный браузер
- **Шаги:** В `D1Form Feedback (required, min 5 chars)` нажать `Submit D1Form` с пустым значением → ввести 3 символа и отправить → дополнить до 8 символов и отправить → нажать `Reset D1Form`.
- **Ожидаемый результат:** Пустой и короткий ввод блокируются, валидное значение передаётся в `getValues()`, `reset()` очищает поле и модель.

### [TC-INT-007] Программный Expose (`getValue`, `setValue`, `clear`, `checkValidity`, `toFocus`)
- **Приоритет:** P1 | **Окружение:** Chrome, Firefox, WebKit, встроенный браузер
- **Шаги:** Последовательно нажать `Read Expose & checkValidity()`, `setValue(...)`, `clear()`, `toFocus()`.
- **Ожидаемый результат:** Все методы возвращают корректное состояние; `toFocus()` переводит фокус на внутренний `<textarea>` (`document.activeElement.tagName === 'TEXTAREA'`).

### [TC-INT-008] Полный цикл событий (`focus`, `input`, `input-lite`, `update:*`, `change`, `change-lite`, `blur`)
- **Приоритет:** P2 | **Окружение:** Chrome
- **Шаги:** Сфокусироваться на `Event Tracker`, ввести `Hi`, нажать `Tab`.
- **Ожидаемый результат:** События срабатывают в корректной последовательности с актуальными `value` и `detail`.

### [TC-INT-009] Защищённые (`disabled`, `readonly`, `loading`) и динамические состояния (`skeleton`, `warning`)
- **Приоритет:** P1 | **Окружение:** Chrome, встроенный браузер
- **Шаги:** Попытаться ввести текст в `Disabled` и `Readonly`, проверить `Blocked Trigger Count`, переключить `Toggle Skeleton`, `Toggle Warning`, `Toggle Disabled`.
- **Ожидаемый результат:** Ввод в `disabled`/`readonly` заблокирован (`Blocked Trigger Count === 0`), динамические состояния корректно обновляют DOM.

### [TC-INT-010] Нативная IME-композиция через Chromium CDP (вьетнамский и японский)
- **Приоритет:** P1 | **Окружение:** Chrome (CDP `Input.imeSetComposition` / `Input.insertText`)
- **Шаги:** В `Controlled Textarea` выполнить композицию `Tieng` → `Tiếng` → commit `Tiếng Việt `, затем `にほんご` → commit `日本語`.
- **Ожидаемый результат:** События `compositionstart`/`compositionupdate`/`compositionend` отрабатывают штатно, итоговое значение и `Model Value` совпадают: `"Tiếng Việt 日本語"`.

---

## BND — Граничные значения, устойчивость и безопасность

### [TC-BND-001] Граничные значения (`""`, `"0"`, `"   "`, `undefined`, длинный текст, Unicode/Emoji, `240px`)
- **Приоритет:** P1 | **Окружение:** Chrome
- **Шаги:** Проверить карточки группы `Boundary Values, Long Text, Unicode, XSS & Narrow Container`.
- **Ожидаемый результат:** `"0"` распознаётся как заполненное значение (`d1-field--isValue`), Unicode/Emoji рендерятся корректно, 60×`A` в узком контейнере `240px` переносятся без горизонтального переполнения.

### [TC-BND-002] Безопасность XSS-ввода
- **Приоритет:** P0 | **Окружение:** Chrome
- **Шаги:** Проверить значение `<img src=x onerror=alert(1)>` в `XSS Escaped Text`.
- **Ожидаемый результат:** Текст остаётся буквальной строкой в `<textarea>`, `document.querySelectorAll('img[src="x"]').length === 0`.

### [TC-BND-003] Жизненный цикл `v-if` (mount / unmount ×3)
- **Приоритет:** P2 | **Окружение:** Chrome
- **Шаги:** Переключить `Toggle Mount` 4 раза (unmount → mount → unmount → mount).
- **Ожидаемый результат:** Компонент чисто удаляется (`0` textarea) и повторно монтируется (`1` textarea) без ошибок в консоли.

---

## RSP — Адаптивность

### [TC-RSP-001] Матрица разрешений (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`)
- **Приоритет:** P1 | **Окружение:** Chrome (`6` ширин), Firefox & WebKit (`375×812`)
- **Шаги:** Изменить размер вьюпорта по матрице и измерить `scrollWidth` vs `clientWidth`.
- **Ожидаемый результат:** `scrollWidth <= clientWidth` на всех разрешениях.

### [TC-RSP-002] Минимальный мобильный рефлоу `320×568` (WCAG 1.4.10)
- **Приоритет:** P1 | **Окружение:** Chrome (`320×568`)
- **Шаги:** Установить вьюпорт `320×568` и сделать скриншот.
- **Ожидаемый результат:** Отсутствует горизонтальная прокрутка страницы, поля читаемы и не обрезаются.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light и Dark)
- **Приоритет:** P1 | **Окружение:** Chrome (Light и `.d1-dark`)
- **Шаги:** Запустить `axe.run(main)` в светлой и тёмной темах.
- **Ожидаемый результат:** `0` нарушений в самом компоненте `D1Textarea`.

### [TC-A11Y-002] Контрастность текста и статусов (WCAG 1.4.3)
- **Приоритет:** P1 | **Окружение:** Chrome (Light и Dark)
- **Шаги:** Измерить контраст текста, лейбла, подсказки, ошибки и предупреждения в Light и Dark.
- **Ожидаемый результат:** Контраст обычного текста ≥ `4.5:1`.

### [TC-A11Y-003] Семантика ARIA, размер цели `cancel` (WCAG 2.5.8) и `:focus-visible` (WCAG 2.4.7)
- **Приоритет:** P0 | **Окружение:** Chrome
- **Шаги:** Проверить `label[for]`, `aria-invalid`, `aria-describedby`, `aria-label`, размеры кнопки очистки `cancel` (`>= 24×24px`), а также перейти на `<textarea>` клавишей `Tab` и проверить видимое кольцо `:focus-visible`.
- **Ожидаемый результат:** Все ARIA-связи валидны, цель `cancel` ≥ `24×24px`, при клавиатурном фокусе отображается видимое кольцо `:focus-visible` (`outlineWidth > 0`).

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 Text Spacing (`640px`)
- **Приоритет:** P1 | **Окружение:** Chrome
- **Шаги:** Эмулировать `prefers-reduced-motion: reduce`, затем `forced-colors: active` (со скриншотом), затем применить оверрайды WCAG 1.4.12 на ширине `640px`.
- **Ожидаемый результат:** High Contrast сохраняет читаемые границы и текст; при увеличении интервалов текста на `640px` отсутствует переполнение.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Ошибки консоли, `pageerror` и сетевые сбои
- **Приоритет:** P0 | **Окружение:** Chrome, Firefox, WebKit, встроенный браузер
- **Шаги:** Собрать `console.error`, `pageerror` и `requestfailed` за весь цикл тестирования.
- **Ожидаемый результат:** `0` ошибок консоли, `0` необработанных исключений, `0` упавших запросов.
