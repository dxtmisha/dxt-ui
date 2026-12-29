# Code Review: `QuantityDesign.tsx`

## 1. Итоговая сводка и оценка качества

**Оценка:** **88 → 100 / 100 (Grade A)**

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Декомпозированные arrow-хелперы рендера (`renderAdd`, `renderAffix`, `renderDecrement`, `renderIncrement`, `renderMask`, `renderValue`), нулевая бизнес-логика в слое представления |
| Dependencies & Usages | A | Корректное наследование от `DesignConstructorAbstract`, использование `SlotStaticInclude.hasContent` и `this.components.render(...)` |
| Modernity vs Legacy | A | Чистые VNode через `h()` и `mergeProps`, корректный `initExpose()` и системный блок `// :classes [!]` |
| Component Design | A | Семантические теги (`<label>` в `editable` для кликабельности всей области, `<span>` в статическом режиме), корректная проброска `slotData` во все 7 слотов |
| Security | A | Отсутствуют `innerHTML` / сырой HTML, данные слотов и пропсов экранируются Vue |
| Accessibility & ARIA | A | Исправлен риск перезаписи `inputAttrs` через `maskAttrs.inputAttrs`, сохраняющий `role="spinbutton"`, `aria-*` и `inputmode` |
| SSR & Isomorphism | A | Проверено в Node SSR (`Quantity.ssr.test.ts`) без предупреждений и браузерных API |
| Memory Safety | A | Отсутствуют ручные ссылки или слушатели вне Vue VNode |
| Bugs & Edge Cases | A | Исправлен shallow-overwrite `inputAttrs` при передаче `maskAttrs.inputAttrs`; корректный фолбэк на нативный `<input>` без `mask` |
| Unit Tests | A | `QuantityDesign.test.ts` + 9 интеграционных тестов в `Quantity.test.ts` (включая новый тест на слияние `maskAttrs.inputAttrs`) |
| Project Rules | A | Системные метки `// :classes [!]` не затронуты вручную, двуязычный TSDoc на всех методах |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

- **`packages/constructor/src/constructors/Quantity/QuantityDesign.tsx:191-215`** (`P1`, Bugs & Edge Cases / A11y Contract)
  - **Причина:** Вызов `mergeProps(this.item.getMaskBinds(), this.props.maskAttrs ?? {}, ...)` выполняет поверхностное слияние объектных пропсов. Передача `maskAttrs: { inputAttrs: { ... } }` полностью перезаписывала объект `inputAttrs` из `getMaskBinds()`, уничтожая `role="spinbutton"`, `inputmode`, `pattern`, `enterkeyhint`, `disabled`, `readonly`, `aria-*`, `onFocus` и `onBeforeinput`.
  - **Изменение:** При наличии `this.props.maskAttrs?.inputAttrs` выполняется явное слияние `mergeProps(maskBinds.inputAttrs ?? {}, this.props.maskAttrs.inputAttrs)`.
  - **Проверка:** Добавлен тест `merges maskAttrs.inputAttrs without clobbering spinbutton ARIA or mobile keyboard attributes` в `Quantity.test.ts` (9/9 пройдено), ESLint — 0 ошибок.

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` нет.
