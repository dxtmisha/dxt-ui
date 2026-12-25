# Спецификация визуального и функционального тестирования: `InputSearch` (`D1InputSearch`)

- **Компонент:** `D1InputSearch` ([D1InputSearch.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/InputSearch/D1InputSearch.vue)) ← `InputSearch` ([InputSearch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputSearch/InputSearch.ts), [InputSearchQuery.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputSearch/InputSearchQuery.ts), [InputSearchDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputSearch/InputSearchDesign.tsx))
- **URL стенда:** `http://127.0.0.1:4173/component-input-search` ([DemoInputSearchPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoInputSearchPage.vue))
- **Браузерная матрица:** Chrome (Blink, полный прогон + CDP IME + `axe-core`), Firefox (Gecko, ключевые визуальные/интерактивные/адаптивные/runtime), WebKit (ключевые кросс-движковые), встроенный интерактивный браузер.

---

## VIS — Визуальный рендеринг

### [TC-VIS-001] Light Theme (`1440×900`, Chrome / Firefox / WebKit / встроенный)
- **Приоритет:** P1
- **Шаги:** Открыть `/component-input-search` в Light-теме при `1440×900`, дождаться шрифтов.
- **Ожидаемый результат:** Все группы отрендерены чисто без горизонтального переполнения; нативный браузерный `::-webkit-search-cancel-button` скрыт, дублирующихся кнопок очистки нет.

### [TC-VIS-002] Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit)
- **Приоритет:** P1
- **Ожидаемый результат:** Поверхности, границы, иконки поиска/очистки, лейблы, сообщения валидации и предупреждений контрастны и читаемы.

### [TC-VIS-003] RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit)
- **Приоритет:** P1
- **Ожидаемый результат:** Иконка поиска, кнопка `cancel`, слоты и текст зеркально выровнены без обрезки и наложений.

### [TC-VIS-004] Варианты внешнего вида, палитры, `width` и `block` (Chrome)
- **Приоритет:** P2
- **Ожидаемый результат:** `Classic`, `Filled`, `Outlined`, `Tonal`, `Boxed`, `Basic`, `Palette Blue`/`Emerald`/`Red`, `Custom Width (260px)` и `Block Width` отображаются корректно без обрезки лейблов.

### [TC-VIS-005] Слоты (`#label`, `#leading`, `#prefix`, `#suffix`, `#trailing`, `#caption`) (Chrome)
- **Приоритет:** P1
- **Ожидаемый результат:** Все слоты видны без перекрытия между текстом ввода и `#caption`/`#suffix`.

### [TC-VIS-006] Состояния, счётчик `counter-show + maxlength`, `warning`, `loading`, `skeleton` (Chrome)
- **Приоритет:** P1
- **Ожидаемый результат:** `Disabled`, `Readonly`, `Loading` (boolean и object), `Skeleton`, `Validation Error`, `Warning Message` отображаются корректно; `Counter & Maxlength` (`value="hello"`, `maxlength=32`) показывает `5 / 32`.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Интерактивный `v-model`: ввод, `cancel`, повторный ввод, внешние кнопки (Chrome / Firefox / WebKit)
- **Приоритет:** P0
- **Шаги:** Ввести текст, дождаться debounce (`320ms`), нажать кнопку `cancel` (`[data-event-type="cancel"]`), проверить возврат фокуса, сразу ввести новый текст, затем нажать `Set Query` / `Clear` / `Reset`.
- **Ожидаемый результат:** DOM `<input>` и `v-model value` синхронны на каждом шаге.

### [TC-INT-002] Debounce (`minQuery=3, delay=500ms`): порог, Backspace ниже `minQuery`, спиннер и `Enter` (Chrome / Firefox / WebKit)
- **Приоритет:** P0
- **Шаги:**
  1. Ввести `"ab"` (`< minQuery`): модель не обновляется, текст `"ab"` сохраняется в `<input>`.
  2. Дописать `"c"` (`"abc"`): появляется индикатор `loading` (`[role="status"]`), модель ещё `""`.
  3. Немедленно нажать `Backspace` (`"ab"`): таймер отменяется, `loading` исчезает, **текст `"ab"` остаётся в `<input>` (не стирается!)**.
  4. Дописать `"cd"` (`"abcd"`) и нажать `Enter`: немедленная отправка без ожидания `500ms`, модель = `"abcd"`.
  5. Проверить внешний `Clear External` во время активного debounce (`"xyz"` → клик `Clear External` до `500ms` → подождать `600ms`): устаревший таймер не должен перезаписать очищенную модель обратно в `"xyz"`.

### [TC-INT-003] Мгновенный поиск (`delay=0, minQuery=0, type="text"`) и `cancel="always"` (Chrome / Firefox / WebKit)
- **Приоритет:** P1
- **Ожидаемый результат:** Каждый символ немедленно обновляет `Instant model` без индикатора загрузки; `cancel` очищает и возвращает фокус.

### [TC-INT-004] Защищённые состояния (`disabled`, `readonly`, динамические переключатели) (Chrome)
- **Приоритет:** P1
- **Ожидаемый результат:** Ввод заблокирован в `disabled` и `readonly`; переключатели `Disabled`/`Readonly`/`Loading`/`Skeleton` обновляют состояние.

### [TC-INT-005] Интеграция с нативным `<form>` и `<D1Form>` (Chrome / Firefox / WebKit)
- **Приоритет:** P1
- **Ожидаемый результат:** Пустой и короткий ввод блокируют отправку; валидный ввод принимается (`Submitted: ...` / `D1Form valid: {"d1Search": "..."}`); `Reset` очищает значение и сбрасывает статус.

### [TC-INT-006] Expose API (`setValue`, `clear`, `toFocus`, `checkValidity`, `isChanged`) (Chrome / Firefox / WebKit)
- **Приоритет:** P1
- **Ожидаемый результат:** Все методы возвращают ожидаемые значения; `toFocus()` переводит фокус на `<input type="search">`.

### [TC-INT-007] События (`focus`, `input`, `input-lite`, `update:*`, `change`, `change-lite`, `blur`) (Chrome)
- **Приоритет:** P1
- **Ожидаемый результат:** События срабатывают в корректном порядке с валидным payload.

### [TC-INT-008] Нативная CDP IME-композиция (вьетнамский + японский) + `Enter` во время композиции (Chrome)
- **Приоритет:** P1
- **Ожидаемый результат:** `Enter` при `isComposing: true` не форсирует преждевременную отправку; после `compositionend` текст `"Tiếng Việt 日本語"` полностью синхронизирован с моделью.

---

## BND — Граничные значения и безопасность

### [TC-BND-001] Граничные значения: `""`, `"   "`, `"0"`, длинный Unicode/Emoji в `220px` (Chrome)
- **Приоритет:** P1
- **Ожидаемый результат:** `"0"` распознаётся как заполненное значение (`d1-field--isValue`, видимая кнопка `cancel`, отсутствие наложения лейбла); длинная строка в `220px` не создаёт горизонтального переполнения страницы.

### [TC-BND-002] XSS-безопасность (`<img src=x onerror=alert(1)>`) (Chrome)
- **Приоритет:** P0
- **Ожидаемый результат:** Значение отображается буквально внутри `<input>`, внедрённых DOM-узлов `<img src="x">` нет (`0`).

### [TC-BND-003] Жизненный цикл `v-if` (unmount во время активного debounce / remount) (Chrome)
- **Приоритет:** P1
- **Ожидаемый результат:** Размонтирование при активном таймере чисто отменяет debounce без ошибок в консоли; повторное монтирование работает корректно.

---

## RSP — Адаптивность

### [TC-RSP-001] Матрица ширин `1920×1080`..`375×812` (Chrome / Firefox / WebKit)
- **Приоритет:** P1
- **Ожидаемый результат:** `scrollWidth <= clientWidth` на всех разрешениях.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome)
- **Приоритет:** P1
- **Ожидаемый результат:** `scrollWidth === 320`, `overflow: false`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` в Light и Dark (Chrome)
- **Приоритет:** P1
- **Ожидаемый результат:** `0` нарушений `axe-core` в элементах `D1InputSearch`.

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light & Dark, Chrome)
- **Приоритет:** P1
- **Ожидаемый результат:** Текст, лейбл, helper, validation и warning ≥ `4.5:1`.

### [TC-A11Y-003] ARIA, клавиатурный `:focus-visible`, `Escape` и размер цели `cancel` (WCAG 2.4.7 / 2.5.8, Chrome)
- **Приоритет:** P1
- **Ожидаемый результат:** Связь `label[for]`, `inputmode="search"`, `enterkeyhint="search"`, `aria-label`, `cancel` ≥ `24×24px`, видимое кольцо `:focus-visible` при `Tab`.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 (`640px`, Chrome)
- **Приоритет:** P2
- **Ожидаемый результат:** `transitionDuration: 0s` при `reduced-motion`, читаемые границы в `forced-colors`, `overflow: false` при `1.5x` line-height и `0.12em` letter-spacing на `640px`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сетевые запросы (Chrome / Firefox / WebKit / встроенный)
- **Приоритет:** P1
- **Ожидаемый результат:** `0` console errors, `0` uncaught exceptions, `0` failed network requests.
