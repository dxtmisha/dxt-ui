# Спецификация тест-кейсов: D1SliderField

- **Сущность**: `D1SliderField`
- **Путь к исходному коду**: `packages/constructor/src/constructors/SliderField`, `packages/d1/src/components/Ui/SliderField`, `packages/demo/src/pages/components/DemoSliderFieldPage.vue`
- **Целевой URL**: `http://localhost:3000/component-slider-field`
- **Справочные материалы**: Нет
- **Последняя проверка / обновление**: `2026-12-15`
- **Всего тест-кейсов**: `6`

---

## 1. Обзор матрицы покрытия

| Категория | Код | Кол-во | Приоритеты | Область фокуса |
| :--- | :--- | :--- | :--- | :--- |
| **Визуал и токены** | `VIS` | 1 | P0 | Одиночный, `showValue=false`, `showThumbLabel`, дробный `step`, диапазонный (`multiple`), `showInput`, `showValueInLabel`, иконки, `marks`/`magnet`, `vertical`, состояния (`disabled`/`readonly`/`required`/`warningMessage`/`validationMessage`/`isSkeleton`), все 6 слотов (`#label` автономно, `#leading`, `#trailing`, `#minLabel`, `#maxLabel`, `#mark`) |
| **Интерактивность и функциональность** | `INT` | 1 | P0 | `v-model`, ручной ввод в `<input type="number">` и нормализация границ/диапазона на `change`/`blur`, `expose` (`getValue`, `setValue`, `clear`, `isChanged`, `checkValidity`, `getValidationMessage`), `<form>` (`FormData`), `disabled`/`readonly`, скелетон и `mount/unmount` |
| **Границы и крайние случаи** | `BND` | 1 | P1 | Значение `0` при `min=-50`, `:label="0"`, Unicode/Кириллица/Вьетнамский/Emoji, RTL (`dir="rtl"` и логический `margin-inline-start`), XSS-экранирование метки, узкий контейнер `260px` |
| **Адаптивность и вьюпорты** | `RSP` | 1 | P1 | Desktop (`1920×1080`, `1440×900`), Laptop (`1024×768`), Tablet (`768×1024`), Mobile (`375×812`, `320×568`) и Mobile Safari (Xcode Simulator) |
| **Доступность (A11Y)** | `A11Y` | 1 | P1 | Корневой `role="group"`, ленивые `aria-labelledby`/`aria-describedby`, уникальность `inputAttrs.id` при `showInput: true/false`, `role="slider"`, `aria-valuemin`/`aria-valuemax`/`aria-valuenow`, кастомные `aria-label` числовых полей, `disabled`/`readonly`, клавиатурная навигация (`ArrowRight`) |
| **Консоль и рантайм** | `LOG` | 1 | P0 | SSR `HTTP 200`, трекинг событий (`update:model-value`, `input`, `input-lite`, `change`, `change-lite`, `focus`, `blur`), `0` ошибок консоли, `0` `[Vue warn]` и `0` сетевых сбоев |

---

## 2. Детальные тест-кейсы

### 2.1 Визуал и дизайн-система (`VIS`)

#### [TC-VIS-001] Рендеринг всех вариантов `D1SliderField`, `showInput`, меток, вертикального режима, состояний, всех 6 слотов и скелетона
- **Приоритет**: `P0 (Critical)`
- **Категория**: `Визуал и дизайн-система`
- **Предусловия**: Открыть `http://localhost:3000/component-slider-field`, вьюпорт `1440×900`, тема `Light`.
- **Шаги проверки**:
  1. Проверить рендеринг всех групп демо-страницы: одиночный, `showValue=false`, дробный шаг, диапазонный `multiple`, `showInput`, `marks`, `vertical`, состояния (`disabled`, `readonly`, `required`, `warningMessage`, `validationMessage`, `isSkeleton`), все 6 слотов включая автономный `#label` (без пропа `label`).
  2. Измерить геометрию и убедиться в отсутствии нулевых размеров и перекрытий.
- **Ожидаемый результат**: Все экземпляры `.d1-sliderField` рендерятся корректно; автономный слот `#label` отображается (`Custom Label Slot`); вертикальный слайдер имеет модификатор `--vertical`.
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-VIS-001.png`, `./screenshots/TC-VIS-001-firefox.png`, `./screenshots/TC-VIS-001-safari.png`)

### 2.2 Интерактивность и функциональность (`INT`)

#### [TC-INT-001] `v-model`, нормализация числового ввода на `change`/`blur`, `expose`, `<form>`, `disabled`/`readonly` и `mount/unmount`
- **Приоритет**: `P0 (Critical)`
- **Категория**: `Интерактивность и функциональность`
- **Предусловия**: Открыть `http://localhost:3000/component-slider-field` на `1440×900`.
- **Шаги проверки**:
  1. Нажать кнопки `Set 0` / `Set 100` в базовой группе и проверить синхронизацию `v-model`.
  2. Ввести `500` в `#demo-brightness-input` (`max=100`) и подтвердить `change`/`blur` — убедиться в нормализации до `100`.
  3. Ввести `95` в `inputMin` диапазона `[20, 80]` (`minimumDistance=10`) и подтвердить `change` — убедиться в ограничении `min <= max - 10` (`70`).
  4. Проверить методы `expose` (`Set 35 (expose)`, `Clear (expose)`, `Read Expose`), отправку `<form>` (`FormData`) и переключение `Toggle Mount` / `Toggle Skeleton`.
- **Ожидаемый результат**: Все интерактивные сценарии, нормализация значений, `expose`-методы и `FormData` работают без сбоев; `disabled`/`readonly` блокируют редактирование.
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-INT-001.png`)

### 2.3 Граничные случаи и крайние сценарии (`BND`)

#### [TC-BND-001] Нулевое значение при `min=-50`, `:label="0"`, Unicode, RTL (`dir="rtl"`), XSS-метка и узкий контейнер
- **Приоритет**: `P1 (High)`
- **Категория**: `Границы и крайние случаи`
- **Предусловия**: Открыть `http://localhost:3000/component-slider-field`.
- **Шаги проверки**:
  1. Проверить отображение значения `0` при `min=-50`, метки `:label="0"` и многоязычного `helper-message` (`Привет · Học tiếng Việt · 🚀`).
  2. Проверить блок `dir="rtl"` (направление и логический `margin-inline-start` у `.d1-sliderField__slider`).
  3. Проверить, что XSS-строка `<img src=x onerror=alert(1)>` отрендерена как экранированный текст без создания тега `<img>`.
- **Ожидаемый результат**: Все граничные значения отображаются корректно, RTL работает симметрично без переполнения, XSS-теги не внедряются в DOM.
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-BND-001.png`)

### 2.4 Адаптивность и вьюпорты (`RSP`)

#### [TC-RSP-001] Проверка адаптивности на `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568` и Mobile Safari
- **Приоритет**: `P1 (High)`
- **Категория**: `Адаптивность и вьюпорты`
- **Предусловия**: Открыть `http://localhost:3000/component-slider-field`.
- **Шаги проверки**:
  1. Последовательно переключить вьюпорт на все 6 разрешений и проверить `scrollWidth <= innerWidth` и отсутствие переполнения у всех `.d1-sliderField`.
  2. Открыть страницу в Mobile Safari (Apple Xcode Simulator `iPhone 18 Pro`) и сделать скриншот.
- **Ожидаемый результат**: `0` переполнений компонентов на всех 6 разрешениях и корректный рендеринг в Mobile Safari.
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-RSP-001.png`, `./screenshots/TC-VIS-001-safari.png`)

### 2.5 Доступность (`A11Y`)

#### [TC-A11Y-001] Корневой `role="group"`, `aria-labelledby`/`aria-describedby`, уникальность `inputAttrs.id`, ARIA ползунков и клавиатура
- **Приоритет**: `P1 (High)`
- **Категория**: `Доступность (A11Y)`
- **Предусловия**: Открыть `http://localhost:3000/component-slider-field`.
- **Шаги проверки**:
  1. Проверить `role="group"`, связку `aria-labelledby` → существующий `id` метки и `aria-describedby` → существующий `id` сообщения поля.
  2. Проверить уникальность `#demo-brightness-input` (`count === 1`, только на `<input type="number">`) и наличие `#demo-hidden-slider-input` (`count === 1`, на `<input type="hidden">`).
  3. Проверить `role="slider"`, `aria-valuemin`/`aria-valuemax`/`aria-valuenow`, кастомные `aria-label` (`Minimum price` / `Maximum price`), `disabled`/`readonly` и реакцию на `ArrowRight`.
- **Ожидаемый результат**: Все WAI-ARIA связи валидны, дубликатов `id` нет, клавиатурная навигация изменяет значение ползунка.
- **Тип доказательства**: `Console/Log`

### 2.6 Консоль и рантайм (`LOG`)

#### [TC-LOG-001] SSR-ответ `HTTP 200`, трекинг событий и мониторинг ошибок консоли, `[Vue warn]` и сети
- **Приоритет**: `P0 (Critical)`
- **Категория**: `Консоль и рантайм`
- **Предусловия**: Выполнить полный прогон взаимодействий в Chrome и Firefox.
- **Шаги проверки**:
  1. Проверить SSR HTML-ответ (`GET http://localhost:3000/component-slider-field`) на `HTTP 200` и наличие `role="group"`.
  2. Проверить события трекера (`focus`, `input`, `change`, `blur`) и убедиться в отсутствии ошибок консоли, `[Vue warn]`, необработанных исключений и сетевых сбоев.
- **Ожидаемый результат**: SSR `200 OK`, события фиксируются корректно, `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`.
- **Тип доказательства**: `Console/Log`
