# Form — сценарии тестирования

Открыть [демо](http://127.0.0.1:5175/component-form) в изолированном контексте каждого браузера. Базовая конфигурация: `1280×800`, светлая тема (`Light`), направление `LTR`, прокрутка `0`. После интерактивных проверок использовать свежую страницу/перезагрузку для независимых групп, где менялось состояние формы.

## VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Приоритет | Действия | Ожидаемый результат |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый рендеринг `<form>`, слотов и пустой формы | P1 | Проверить количество `form.d1-form`, порядок дочерних блоков (`Custom Form Header Slot`, `General Usage`, `Custom Form Footer Slot`) и контейнер `empty-form-probe` (`<D1Form/>`) | Корневой элемент `<form class="d1-form" novalidate>`, слоты отображаются строго в порядке `header -> default -> footer`, пустая форма рендерится без визуальных артефактов |
| `TC-VIS-002` | Светлая/тёмная тема (`.d1-dark`) и направление `LTR`/`RTL` | P1 | Переключить `Theme: Dark` и `Direction: RTL`, проверить стили, направление текста и отсутствие визуального наложения контролов | Элементы формы корректно адаптируют палитру в тёмной теме и выравнивание в `RTL` без перекрытия текстов |

## INT — Функциональное поведение и переходы состояний

| ID | Сценарий | Приоритет | Действия | Ожидаемый результат |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Ввод пользователя, одноразовая эмиссия событий `input`/`model` и `change`/`submit` | P1 | В основной форме установить фокус на `Username`, ввести символ `X`, затем перенести фокус на `Email Address` (`blur`), нажать `Submit Form` | На 1 нажатие клавиши события `update:value`, `update:modelValue`, `input`, `inputLite`, `inputValues` срабатывают ровно **1 раз** (без дублирования при всплытии DOM-события); при потере фокуса фиксируется `changeValues`; при отправке срабатывает `submit` без перезагрузки страницы |
| `TC-INT-002` | Цепочка `FormExpose`: `set`, `setValues`, `getValues`, `setValuesAll`, `reset`, `submit` | P1 | Ввести `alice_ui` в `Username` -> нажать `Set Username` (`set`) -> `Get Values` -> `Expose Reset` (`reset`) -> `Fill Sample Data` (`setValues`) -> `Clear Form` (`setValuesAll`) -> `Programmatic Submit` (`submit`) | При `Set Username` и поле, и `v-model` (`Current Form Values`) обновляются до `updated_user`; при `Expose Reset` поле и `v-model` синхронно возвращаются к `johndoe`; при `Clear Form` значения очищаются; `Programmatic Submit` вызывает событие `submit` |
| `TC-INT-003` | Нативный режим (`native=true`), радио/чекбокс и `Reset Native` | P1 | В `Native HTML Form Elements` отредактировать `title`, сменить `category`, отметить `high` и нажать `Reset Native` (`reset()`), затем `Fill Native`, переключить `subscribe` и нажать нативную кнопку `Reset` (или `Submit Native`) | И редактирование, и `Fill Native`, и `Reset Native` синхронно обновляют DOM-контролы и `Native Values` (`v-model`); отправка вызывает `native-submit` |
| `TC-INT-004` | Контролируемый режим `:value` и HTML-атрибуты `<form>` | P1 | Проверить атрибуты формы `controlled-attributes-form` (`action`, `method`, `enctype`, `target`, `autocomplete`, `novalidate`); нажать `Apply :value Prop`, затем `Read getValues()` | Атрибуты совпадают со свойствами; `:value` обновляет поля формы до `WELCOME50` / `eu`, `getValues()` возвращает актуальный объект |
| `TC-INT-005` | Поток валидации (`checkValidity()`) и восстановление после ошибки | P1 | В `Validation & Invalid State Flow` нажать `Check Validation` -> ввести `CODE-1` -> проверить `Check Validation` -> очистить ввод до `""` -> нажать `Check Validation` -> нажать `Fill Valid Code` -> нажать `Reset to Initial` | Пустое обязательное поле даёт `valid=false`, заполненное — `valid=true`, очистка возвращает `valid=false`, `Fill Valid Code` устанавливает `VALID-2026` (`valid=true`), `Reset to Initial` восстанавливает `values={"requiredCode":""}` (`valid=false`) |
| `TC-INT-006` | Кнопка `<button type="reset">` и радиогруппа `notification` | P1 | В основной форме переключить радиокнопку `sms`, снять `I accept Terms and Conditions`, затем нажать `Reset Form` (`type="reset"`) | `event.preventDefault()` предотвращает нативный перезапуск страницы; радиокнопка и чекбокс восстанавливаются к исходным значениям (`email`, `true`), в истории событий фиксируются `reset`, `inputValues`, `changeValues` |

## BND — Границы, устойчивость и безопасность

| ID | Сценарий | Приоритет | Действия | Ожидаемый результат |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Значение `0`, пробелы, Unicode, длинная строка и XSS-пейлоад | P1 | Проверить секцию `Boundary & Edge Cases`: прочитать значения `emptyText`, `whitespaceText`, `zeroCount`, `unicodeText`, `xssText`, проверить переполнение узкого контейнера и отсутствие DOM-узлов `<img>` | `zeroCount: "0"` не отбрасывается; пробелы сохранены; Unicode/emoji отображаются корректно; `xssText` рендерится исключительно как текст (0 узлов `<img>` внутри формы); горизонтального переполнения нет |
| `TC-BND-002` | Пустая форма (`<D1Form/>`) | P2 | Проверить разметку и поведение `<form>` в `empty-form-probe` при отправке | Отображается `<form class="d1-form" novalidate></form>` без исключений и ошибок консоли |

## RSP — Адаптивность и раскладка

| ID | Сценарий | Приоритет | Действия | Ожидаемый результат |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Вьюпорты `1280×800`, `768×1024`, `375×812`, `320×568` | P1 | Изменить размер окна по всем 4 брейкпоинтам и проверить `documentElement.scrollWidth <= innerWidth` | На всех ширинах горизонтальное переполнение отсутствует (`overflow: false`) |

## A11Y — Доступность и инклюзивное взаимодействие

| ID | Сценарий | Приоритет | Действия | Ожидаемый результат |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `aria-label`, `<fieldset>/<legend>` и аудит `axe-core` | P1 | Проверить форму `Accessible contact preferences form` с помощью `axe-core` и атрибутов DOM | `<form>` имеет `aria-label`, содержит `<fieldset><legend>Contact Preferences</legend>`, критических нарушений `axe-core` по форме `[]` нет |
| `TC-A11Y-002` | Клавиатурный ввод и отправка формы через `Enter` | P1 | Сфокусироваться через клавиатуру на поле `contactEmail`, ввести `a11y@example.com` и нажать `Enter` | Клавиатурный фокус перемещается логично; нажатие `Enter` внутри поля формы вызывает событие отправки `a11y-submit` |
| `TC-A11Y-003` | Масштаб текста `200%` на `320 px`, `prefers-reduced-motion: reduce` и `forced-colors: active` | P2 | Установить размер шрифта `200%` при ширине `320 px`; включить медиа-режимы `reducedMotion: 'reduce'` и `forcedColors: 'active'` | При `200%` на `320 px` переполнение отсутствует; в `reducedMotion` и `forcedColors` форма и элементы управления остаются читаемыми и работоспособными |

## LOG — Жизненный цикл, SSR и консоль

| ID | Сценарий | Приоритет | Действия | Ожидаемый результат |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Управляемое размонтирование и повторное монтирование формы (`Unmount`/`Mount`) | P1 | В `Lifecycle & Conditional Mount` нажать `Toggle Mount` (размонтировать форму с `D1Input`), затем нажать `Toggle Mount` снова и ввести текст `Reborn` | После размонтирования состояние `Mounted: false`, ошибок и утечек нет; после повторного монтирования дочерний `D1Input` повторно регистрируется и корректно принимает ввод |
| `TC-LOG-002` | SSR-разметка, гидратация и чистота консоли/сети | P1 | Получить SSR HTML `/component-form`, проверить наличие `<form class="d1-form" novalidate`, сопоставить с гидратированным DOM; собрать `console.error`, `console.warn`, `pageerror`, `requestfailed` | Серверный HTML совпадает с клиентским, предупреждений гидратации, ошибок консоли и сетевых сбоев нет (`0`) |
