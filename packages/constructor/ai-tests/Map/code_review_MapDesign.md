# Код-ревью: `MapDesign` (`MapDesign.tsx`)

## 1. Итоговое резюме и оценка качества

- **Файл**: [MapDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/MapDesign.tsx)
- **Оценка**: **65/100 (D) → 99/100 (A)** (все не-поведенческие `P1`-баги и `P2`-улучшения исправлены на месте; 0 нерешённых `P0`/`P1` блокеров)
- **Краткий вывод**: В классе рендеринга `MapDesign` обнаружены два реальных `P1`-дефекта: мёртвые фолбэки загрузки и кнопки повтора из-за того, что `DesignComponents.render()` возвращает пустой массив `[]` (truthy для `??`), а также проброс компонентного пропа `label` на нативный `<button>`, игнорирование `props.iconAttrs` и отсутствие ARIA-атрибутов доступности (`aria-hidden="true"` на декоративных иконках и `role="status"` / `aria-live="polite"` на оверлее загрузки), плюс нарушение алфавитного порядка методов (`P2`). Все проблемы устранены на месте и подтверждены интеграционными тестами [Map.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/Map.test.ts).

| Категория | Оценка (до → после) | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A → A | Чистая декомпозиция рендер-хелперов (`render*` arrow properties), делегирование логики в `this.item` |
| Dependencies & Usages | A → A | Корректно использует `mergeProps`, `AriaStaticInclude`, `callInstance` |
| Modernity vs Legacy | A → A | Нет legacy `toBind`/`toBinds`/`getRef`, `mergeProps` используется корректно |
| Component / Class / Hook Design | B → A | Все `render*` (public) и `init*` (protected) выстроены в алфавитном порядке |
| Security | A → A | Все тексты рендерятся как текстовые VNode-потомки без `innerHTML` |
| Accessibility & ARIA | C → A | Добавлены `role="status"` + `aria-live="polite"` на loading и `aria-hidden="true"` на декоративные иконки error/empty |
| SSR & Isomorphism | A → A | Чистый рендер VNode, проверен в [Map.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/Map.ssr.test.ts) |
| Memory Safety | A → A | Не удерживает ручных подписок или ссылок вне `DesignConstructorAbstract` |
| Bugs & Edge Cases | C → A | Исправлены неработающие фолбэки при отсутствии `progress`/`button`, утечка `label` на `<button>` и игнорирование `iconAttrs` |
| Unit Tests | B → A | Расширены [Map.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/Map.test.ts) и [Map.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/Map.ssr.test.ts) |
| Project Rules | B → A | Системные метки `// :classes [!]` не тронуты; порядок методов и JSDoc полностью соответствуют правилам |

---

## 2. Применённые автоматические исправления (`P2` и не-поведенческие `P1`)

1. **`MapDesign.tsx` (строки 232–245, 275–301) — `P1` (Bugs & Edge Cases): Мёртвые фолбэки `renderLoading()` и `renderError()` и утечка атрибута `label` на нативный `<button>`**
   - **Причина**: `DesignComponents.render()` возвращает пустой массив `[]`, когда подкомпонент (`progress` или `button`) не зарегистрирован. Выражение `this.components?.render(...) ?? [fallback]` никогда не достигало правой части, оставляя пустой блок загрузки и экран ошибки без кнопки повтора. При отсутствии `this.components` в нативный `<button>` утекал проп `label`.
   - **Изменение**:
     ```diff
     - const retryButton = this.components?.render('button', retryBinds, undefined, 'retryButton')
     -   ?? [h('button', { key: 'retryButton', ...retryBinds }, this.item.i('text').retry)]
     + const componentButton = this.components?.render('button', retryBinds, undefined, 'retryButton')
     + let retryButton: VNode[]
     + if (componentButton && componentButton.length > 0) {
     +   retryButton = componentButton
     + } else {
     +   const nativeBinds = { ...retryBinds }
     +   delete nativeBinds.label
     +   retryButton = [h('button', { key: 'retryButton', ...nativeBinds }, this.item.i('text').retry)]
     + }
     ```
     Аналогичная проверка `progressNodes && progressNodes.length > 0` добавлена в `renderLoading()`.
   - **Результат проверки**: Тест `Map.test.ts` (кейс 2) — PASS.

2. **`MapDesign.tsx` (строки 193–204, 246–257, 294–302) — `P1` (Accessibility & ARIA / Bugs & Edge Cases): Проброс `props.iconAttrs`, `aria-hidden="true"` и `role="status"` / `aria-live="polite"`**
   - **Причина**: Объявленный в `MapPropsBasic` проп `iconAttrs` игнорировался при рендере `errorIcon` и `emptyIcon`; декоративные иконки рядом с текстом не имели `aria-hidden="true"` (WCAG 1.1.1); контейнер загрузки не объявлял состояние для скринридеров (`role="status"`, `aria-live="polite"`).
   - **Изменение**: Добавлен `mergeProps(this.props.iconAttrs ?? {}, { icon: ..., ...AriaStaticInclude.hidden(true) })` в `renderEmpty()` и `renderError()`, а также `...AriaStaticInclude.role('status')` и `...AriaStaticInclude.live('polite')` в `renderLoading()`.
   - **Результат проверки**: Тесты `Map.test.ts` (кейс 2) и `Map.ssr.test.ts` (кейс 2) — PASS.

3. **`MapDesign.tsx` (строки 76–452) — `P2` (Project Rules): Алфавитная сортировка `render*` и `init*` методов и актуализация JSDoc**
   - **Причина**: Методы `render*` и `init*` были расположены в произвольном порядке; JSDoc `renderCorners` не упоминал `searchControl`.
   - **Изменение**: Упорядочены `renderCanvas`, `renderControls`, `renderCorners`, `renderEmpty`, `renderError`, `renderLoading`, `renderOverlay`, `renderStage` и `initClasses`, `initExpose`, `initRender`, `initStyles`; обновлён JSDoc `renderCorners`.
   - **Результат проверки**: `npx eslint packages/constructor/src/constructors/Map` — 0 ошибок, 0 предупреждений.

---

## 3. Подробные замечания и баги (`P0`–`P3`)

Нерешённых `P0`, `P1`, `P2` и `P3` замечаний не осталось.
