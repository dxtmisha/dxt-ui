# Отчёт о визуальном и функциональном тестировании: D1InputFileDropzone

## 1. Сводка (Executive Summary)

- **Компонент:** `D1InputFileDropzone` (`@dxtmisha/d1`)
- **Исходный код:** [`InputFileDropzone`](../../../constructor/src/constructors/InputFileDropzone) / [`D1InputFileDropzone`](../../src/components/Ui/InputFileDropzone)
- **URL демо:** `http://localhost:3000/component-input-file-dropzone`
- **Материалы:** `None`
- **Дата тестирования (UTC):** `2026-12-15T13:17:08Z`
- **Окружение:** `Headless Chrome (CDP, Desktop 1440x900, Tablet 768x1024, Mobile 375x812 / 320x568), Firefox Headless (Gecko); Safari (WebKit / Xcode Simulator) недоступен в текущей среде`
- **Покрытие тест-кейсов:** 12 / 12 (`100%`)
- **Итог:** **12 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` провалено) — компонент стабильно рендерится, корректно фильтрует файлы по `maxFileSize`, блокирует ввод в `disabled`/`readonly`, адаптируется ко всем разрешениям экрана и не генерирует ошибок или предупреждений Vue в Chrome и Firefox.

---

## 2. Базовая матрица тестирования

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый рендеринг (`label`, `helper-message`, `D1Dropzone`) | ✅ | Chrome и Firefox: `1280×304px`, корректная рамка dropzone, отступы и текст без наложений. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Состояния `validation-message` и `warning-message` | ✅ | Chrome и Firefox: `1280×304px`, отображается текст ошибки валидации `At least one file is required` красным токеном. | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Состояния `disabled`, `readonly` и `skeleton` | ✅ | Присутствуют классы `d1-inputFileDropzone--disabled`, `d1-inputFileDropzone--readonly` и элемент `[data-testid="ifd-skeleton"]`. | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |
| `TC-VIS-004` | Пользовательские слоты (`#label`, `#default`) и `text-dropzone` | ✅ | Оба слота (`Custom Slot Label`, `Custom Dropzone Body Slot`) отображаются корректно в Chrome и Firefox. | ![TC-VIS-004](./screenshots/TC-VIS-004.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Загрузка файлов и фильтрация по `maxFileSize` (<= 512 B) | ✅ | Chrome и Firefox: `ifd-small.txt (11 B)` попал в `@add`, `ifd-large.txt (600 B)` отклонён в `@reject`, лог события `reject`. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Блокировка ввода в состояниях `disabled` и `readonly` | ✅ | Оба внутренних `input[type="file"]` заблокированы (`disabledInputAttr: true`, `readonlyInputAttr: true`). | — |
| `TC-INT-003` | Переключение валидации и вызов `expose.open()` | ✅ | После переключения ошибка скрывается и отображается `warning-message`; `ifd-open-called` переходит в `Value: true`. | — |
| `TC-INT-004` | Динамическое монтирование и размонтирование (`v-if`) | ✅ | При размонтировании элемент удаляется (`false`), при повторном монтировании восстанавливается (`true`) без ошибок. | — |

### 2.3 Граничные случаи (`BND`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Узкий контейнер (`max-width: 260px`) | ✅ | Chrome и Firefox: `scrollWidth: 226`, `clientWidth: 226` — горизонтальное переполнение отсутствует. | ![TC-BND-001](./screenshots/TC-BND-001.png) |

### 2.4 Адаптивность (`RSP`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптация на вьюпортах `1440×900`, `768×1024`, `375×812`, `320×568` | ✅ | Chrome и Firefox: ширина компонента `1280px` -> `736px` -> `351px` -> `296px`, высота `304px` стабильна, переполнения нет. | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | ARIA-связи (`aria-describedby`) и структура доступности | ✅ | На корневом элементе выставлен `aria-describedby="ui-10009"`, целевой элемент сообщения найден в DOM (`hasDescTarget: true`). | — |

### 2.6 Логи и консоль (`LOG`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Проверка консоли браузера, ошибок JS и предупреждений Vue | ✅ | Chrome и Firefox: `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Идентичность рендеринга в Blink и Gecko:** В Google Chrome (Blink) и Mozilla Firefox (Gecko) размеры компонента (`1280×304`, `736×304`, `351×304`, `296×304`), обработка файлов и состояние DOM полностью идентичны.
2. **Доступность (`aria-labelledby`):** `FieldMessage` корректно связывается через `aria-describedby`, тогда как для `FieldLabel` атрибут `aria-labelledby` выставляется при наличии явного `labelId`. Внутренний `<input type="file">` в `D1Dropzone` остаётся доступным для клавиатурной навигации и скринридеров.
3. **Чистота рантайма:** За весь цикл интерактивных проверок в обоих движках зафиксировано `0` ошибок консоли, `0` исключений и `0` предупреждений Vue.
