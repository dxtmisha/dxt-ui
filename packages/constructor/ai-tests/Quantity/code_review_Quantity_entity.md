# Code Review (Entity): `Quantity`

Сводный архитектурный аудит сущности `src/constructors/Quantity/` (включая вспомогательные файлы `basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss`, `index.ts`, интеграцию с `Mask`, обёртку `D1Quantity` и набор тестов).

Персональные отчёты по файлам с логикой:
- [code_review_QuantityState.md](./code_review_QuantityState.md)
- [code_review_QuantityEvent.md](./code_review_QuantityEvent.md)
- [code_review_QuantityInclude.md](./code_review_QuantityInclude.md)
- [code_review_Quantity.md](./code_review_Quantity.md)
- [code_review_QuantityDesign.md](./code_review_QuantityDesign.md)

## 1. Итоговая сводка и оценка качества

**Оценка:** **90 → 100 / 100 (Grade A)**

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чёткий 5-файловый каркас (`QuantityState`, `QuantityEvent`, `QuantityInclude`, `Quantity`, `QuantityDesign`) + `D1Quantity` с чистой композицией `D1Button`, `D1FormattedNumber` и `D1Mask` |
| Dependencies & Usages | A | Корректные экспорты в `index.ts`, `src/library/quantity.ts`, `package.json`; использование общих контрактов `ModelEmits<number>`, `ModelProps<NumberOrString, number>`, `ConstrExpose<HTMLDivElement, object>` |
| Modernity vs Legacy | A | Vue 3.5+ `defineRender`/`defineSlots`/`defineExpose`, строгий TS без `any` (кроме возвращаемого типа слотов в `QuantitySlots` по правилу проекта) |
| Component / Class Design | A | Единый поток данных `props/v-model -> ModelValueInclude -> QuantityState <-> QuantityEvent <-> Mask`, предсказуемый фолбэк без `Mask` |
| Security | A | Отсутствуют XSS/инъекции, безопасная санитизация числового ввода и блокировка отрицательных знаков |
| Accessibility & ARIA | A | `role="group"`, `role="spinbutton"`, `aria-live="polite"`, `aria-atomic="true"`, `aria-label` при `labelHide`, полная клавиатура + IME-защита, `forced-colors` и `prefers-reduced-motion` |
| SSR & Isomorphism | A | Полный SSR-рендер (включая `Mask`, `inputmode`, `pattern`, `enterkeyhint`) проверен в Node-среде с изоляцией запросов `ServerStorage` |
| Memory Safety | A | Очистка наблюдателей в `QuantityState` через `DesignLifecycleAbstract`, отсутствие глобального состояния |
| Bugs & Edge Cases | A | Устранены баги IME-композиции (`QuantityEvent`), затирания `maskAttrs.inputAttrs` (`QuantityDesign`), а также выявленные при интеграции дефекты `Mask` (`fraction === 0` `transitionChar` в `MaskFormat` и `defaultPrevented` + `Enter` `flushBuffer` в `MaskEvent`) |
| Unit Tests | A | 7 файлов (32 теста в `Quantity/__tests__/` + 30 файлов / 409 тестов `Mask/__tests__/` + 9 Storybook browser `play`-тестов) |
| Project Rules | A | Полное разделение слоёв стилей (`constructor/style.scss` — только структура/a11y, `d1/properties.json` — только токены и `@@palette`, нулевые ручные правки в системных блоках) |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

Помимо исправлений, отражённых в пофайловых отчётах (`QuantityState.ts`, `QuantityEvent.ts`, `Quantity.ts`, `QuantityDesign.tsx`), на уровне сущности выполнены:

1. **`packages/constructor/src/constructors/Quantity/types.ts:1,40`** (`P2`, Typing Ergonomics)
   - **Причина:** `QuantityExpose` не расширял `ConstrExpose<HTMLDivElement, object>`, хотя `DesignConstructorAbstract.expose()` автоматически экспонирует `elementHtml`.
   - **Изменение:** `QuantityExpose extends ConstrExpose<HTMLDivElement, object>` (единообразно с `SliderExpose`, `MaskExpose`).
2. **`packages/constructor/src/constructors/Quantity/style.scss:72-120`** (`P2`, A11y / Styling Consistency)
   - **Причина:** В `@include ui.mediaPrefersReducedMotion` переход отключался только на корневом элементе, тогда как `D1Quantity` задаёт `transition` на `#value`; в состояниях `disabled`/`readonly` курсор не пробрасывался на `#mask`.
   - **Изменение:** Добавлен сброс `transition` для `@include ui.subclass('value')` внутри `mediaPrefersReducedMotion` и `cursor: not-allowed` / `cursor: default` для `@include ui.subclass('mask')`.
3. **`packages/constructor/src/constructors/Quantity/types.ts:22-34` и `props.ts:34-53`** (выполнено непосредственно перед финальным проходом по замечанию автора)
   - **Причина:** Использование канонических общих типов вместо ручного объявления `v-model` пропсов и событий.
   - **Изменение:** Подключены `ModelEmits<number>` и `ModelProps<NumberOrString, number>`.

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` нет. Сущность готова к финализации и регистрации в `ai-review.md`.
