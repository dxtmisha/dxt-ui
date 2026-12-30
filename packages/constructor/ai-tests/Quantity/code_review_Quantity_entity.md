# Code Review (Entity): `Quantity`

Сводный повторный (delta + полная верификация) архитектурный аудит сущности `src/constructors/Quantity/` (включая вспомогательные файлы `basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss`, `index.ts`), обёртки `packages/d1/src/components/Ui/Quantity/` (`D1Quantity.vue`, `properties.json`, `styleToken.scss`, `props.ts`) и набора тестов `Quantity/__tests__/` после правок визуального аудита (перенос скелетона в `valueClasses` и правка прозрачности `disabled + editable`).

Персональные отчёты по файлам с логикой:
- [code_review_QuantityState.md](./code_review_QuantityState.md)
- [code_review_QuantityEvent.md](./code_review_QuantityEvent.md)
- [code_review_QuantityInclude.md](./code_review_QuantityInclude.md)
- [code_review_Quantity.md](./code_review_Quantity.md)
- [code_review_QuantityDesign.md](./code_review_QuantityDesign.md)

## 1. Итоговая сводка и оценка качества

**Оценка:** **97 → 100 / 100 (Grade A)**

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чёткий 5-файловый каркас (`QuantityState`, `QuantityEvent`, `QuantityInclude`, `Quantity`, `QuantityDesign`) + `D1Quantity` с чистой композицией `D1Button`, `D1FormattedNumber` и `D1Mask`; скелетон корректно разделён между кнопками (`isSkeleton`) и областью `#value` (`valueClasses`) |
| Dependencies & Usages | A | Корректные экспорты в `index.ts`, `src/library/quantity.ts`, `package.json`; канонические типы `ModelEmits<number>`, `ModelProps<NumberOrString, number>`, `ConstrExpose<HTMLDivElement, object>` |
| Modernity vs Legacy | A | Vue 3.5+ `defineRender`/`defineSlots`/`defineExpose`, строгий TS без `any` (кроме возвращаемого типа слотов в `QuantitySlots` по правилу проекта) |
| Component / Class Design | A | Единый поток данных `props/v-model -> ModelValueInclude -> QuantityState <-> QuantityEvent <-> Mask`; восстановлен алфавитный порядок геттеров в `Quantity.ts` |
| Security | A | Отсутствуют XSS/инъекции, безопасная санитизация числового ввода и блокировка отрицательных знаков |
| Accessibility & ARIA | A | `role="group"`, `role="spinbutton"`, `aria-live="polite"`, `aria-atomic="true"`, `aria-label` при `labelHide`, полная клавиатура + IME-защита, `forced-colors` и `prefers-reduced-motion` |
| SSR & Isomorphism | A | Полный SSR-рендер в Node-среде (3 теста в `Quantity.ssr.test.ts`), включая `Mask`, мобильные подсказки, изоляцию запросов `ServerStorage` и корректный SSR-рендер `isSkeleton` в свёрнутом, активном и `editable`-режимах |
| Memory Safety | A | Очистка наблюдателей в `QuantityState` через `DesignLifecycleAbstract`, ленивая инстанциация `skeleton`/`formattedNumber`, отсутствие глобального состояния |
| Bugs & Edge Cases | A | Регрессий после правок визуального аудита (`valueClasses`, `#value` `border-radius`, `~roundedFull > #value`, удаление `#mask { opacity }` в `~disabled`) не выявлено; все 45 CSS-переменных в `D1Quantity/styleToken.scss` валидны (`--sys-height` наследуется от `~size`) |
| Unit Tests | A | 7 файлов / 34 теста в `Quantity/__tests__/` (3 SSR, 8 `QuantityState`, 4 `QuantityEvent`, 6 `Quantity.unit`, 2 `QuantityInclude`, 1 `QuantityDesign`, 10 `Quantity` integration); ESLint — 0 ошибок и 0 предупреждений |
| Project Rules | A | Полное разделение слоёв стилей (`constructor/style.scss` — только структура/a11y, `d1/properties.json` — только токены и `@@palette`, без переопределения внутренних стилей дочернего `#mask` и без ручных правок в системных блоках `// :* [!]`) |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

1. **`packages/constructor/src/constructors/Quantity/Quantity.ts:184-229`** (`P2`, Class Design / Member Ordering)
   - **Причина:** Добавленный в рамках визуального аудита геттер `get valueClasses()` располагался перед `get slotData()`, нарушая алфавитный порядок в группе нативных геттеров `get`.
   - **Изменение:** `get valueClasses()` перемещён после `get slotData()`.
   - **Проверка:** Все 7 файлов / 34 теста Vitest пройдены, ESLint — 0 ошибок / 0 предупреждений.
2. **Расширение тестового покрытия `valueClasses` / `isSkeleton`** (`Quantity/__tests__/`):
   - `Quantity.unit.test.ts`: добавлены проверки отсутствия `d1-skeleton__background` в `instance.classes`, проброса `isSkeleton` в `getButtonAddBinds()` / `getButtonDecrementBinds()` / `getButtonIncrementBinds()` и очистки `instance.valueClasses` при переключении `isSkeleton: true → false`.
   - `Quantity.test.ts`: добавлен интеграционный тест, проверяющий `isSkeleton: true` в свёрнутом режиме (только на кнопке `.d1-quantity__add`, без класса на корне), в активном степпере (`d1-skeleton__background` на `<span>` `.d1-quantity__value` и `data-skeleton="true"` на обеих кнопках), в `editable`-режиме (`<label>` `.d1-quantity__value`), а также реактивное отключение `isSkeleton`.
   - `Quantity.ssr.test.ts`: добавлен SSR-тест на `isSkeleton: true` для свёрнутого, активного и `editable`-состояний в Node-среде.

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` в пределах сущности `Quantity` нет.

- **Устранённый `P3`:** Из `packages/d1/src/components/Ui/Quantity/properties.json` удалён дубликат `"border-radius": "var(--sys-height) * {sys.rounded.adaptive.md}"` в `~editable > #value`, `D1Quantity/styleToken.scss` перегенерирован через `npm run ui -- --name quantity`.
- **Межкомпонентная заметка (вне scope `Quantity`) — `D1Mask` `disabled`:**
  - Удаление `#mask { opacity }` из `D1Quantity/properties.json` соответствует правилу инкапсуляции стилей дочерних компонентов; добавление собственного `disabled`-состояния в `Mask` относится к отдельной сущности `Mask`.
