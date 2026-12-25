# Спецификация тестирования: `InputSocial` (`D1InputSocial`)

**Конструктор:** `packages/constructor/src/constructors/InputSocial`  
**UI-обёртка:** `packages/d1/src/components/Ui/InputSocial/D1InputSocial.vue`  
**Демо-страница:** `http://127.0.0.1:4173/component-input-social` (`packages/demo/src/pages/components/DemoInputSocialPage.vue`)  
**Язык отчёта:** русский  
**Дата:** 2026-12-25

---

## Матрица окружений

| Браузер / движок | Область проверки |
| --- | --- |
| Chromium (Chrome 159, Blink) | Полный прогон `VIS`, `INT`, `BND`, `RSP` (`1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`), `A11Y` (`axe-core` Light + Dark, `forced-colors`), RTL, `LOG` |
| Firefox (162, Gecko) | Ключевые сценарии `VIS` (Light + Dark), `INT` (включая реальную вставку `Meta+C`/`Meta+V`), `BND`, `RSP` (`1440×900`, `375×812`), `A11Y` (`axe-core` Light + Dark), RTL, `LOG` |
| WebKit (27.2) | Ключевые сценарии `VIS` (Light + Dark), `INT`, `BND`, `RSP` (`1440×900`, `375×812`), `A11Y` (`axe-core` Light + Dark), RTL, `LOG` |
| iOS Simulator (`xcrun simctl`) | Недоступен в текущем окружении |

---

## VIS — Визуальный рендеринг и соответствие дизайн-токенам

### [TC-VIS-001] Социальные сети (`telegram`, `github`, `youtube`, `instagram`, `vk`, `discord`)
- Priority: P1
- Expected: Отображаются корректные `label`, `prefix`, иконки и начальные значения.

### [TC-VIS-002] Состояния (`success`, `loading`, `disabled`, `readonly`, `validationMessage`, `isSkeleton`)
- Priority: P1
- Expected: Визуально различимы все состояния, включая сообщение `Username is required` и скелетон.

### [TC-VIS-003] Слоты `#label` и `#caption`
- Priority: P2
- Expected: Пользовательские слоты отображаются без ошибок и перекрытий.

### [TC-VIS-004] Тёмная тема (`Dark mode`)
- Priority: P1
- Expected: Корректная адаптация фонов, границ, текста и иконок соцсетей.

### [TC-VIS-005] RTL (`dir="rtl"`)
- Priority: P1
- Expected: Корректное зеркалирование лейаута без искажения URL-префиксов и `@handle` и без горизонтального скролла.

---

## INT — Функциональное поведение и реальный ввод

### [TC-INT-001] Telegram: очистка кнопкой `cancel`, ввод допустимых и недопустимых символов, `Backspace`, выделение и замена
- Priority: P1
- Expected: Недопустимые символы (`!`, пробел, повторный `@`) фильтруются маской, `v-model` синхронизируется на каждом шаге.

### [TC-INT-002] Вставка текста (`paste`) в замаскированное поле
- Priority: P1
- Expected: Вставленный текст корректно заменяет выделение в Chromium, Firefox и WebKit.

### [TC-INT-003] Пустое поле YouTube: ввод никнейма
- Priority: P1
- Expected: Введённый никнейм отображается и обновляет `v-model`.

### [TC-INT-004] Динамическое переключение `socialType` (`telegram` → `github` → `instagram` → `undefined`) и `socialIcons`
- Priority: P1
- Expected: Меняются `label`, `prefix`, `icon` (для `github` — кастомная иконка `code`), в `Plain Input` маска отключается и разрешается свободный ввод.

### [TC-INT-005] Динамические `disabled` / `readonly`
- Priority: P1
- Expected: Кнопки переключают атрибуты `disabled` и `readOnly` на `<input>`.

### [TC-INT-006] Программный API (`Expose`: `setValue`, `clear`, `checkValidity`)
- Priority: P1
- Expected: Методы обновляют значение поля и согласованно возвращают состояние через `getValue()` и `checkValidity()`.

### [TC-INT-007] Поток событий (`focus`, `input`, `change`, `blur`, `update:modelValue`)
- Priority: P1
- Expected: События срабатывают и передают корректный payload.

---

## BND — Граничные случаи и жизненный цикл

### [TC-BND-001] Узкий контейнер (`240px`) и длинное значение
- Priority: P1
- Expected: Отсутствие горизонтального переполнения (`scrollWidth <= clientWidth`), значение остаётся читаемым.

### [TC-BND-002] Монтирование / размонтирование (`v-if`)
- Priority: P1
- Expected: Поле корректно удаляется и возвращается в DOM без ошибок.

---

## RSP — Адаптивность

### [TC-RSP-001] Reflow на `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`
- Priority: P1
- Expected: Отсутствие горизонтального переполнения страницы.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] `axe-core` WCAG 2.2 AA (Light и Dark)
- Priority: P1
- Expected: `0` нарушений доступности, относящихся к `D1InputSocial`.

### [TC-A11Y-002] Режим повышенной контрастности (`forced-colors: active`)
- Priority: P2
- Expected: Чёткие системные границы и читаемый текст.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Ошибки консоли, `pageerror` и сетевые сбои
- Priority: P1
- Expected: `0` ошибок консоли, `0` `pageerror`, `0` упавших запросов.
