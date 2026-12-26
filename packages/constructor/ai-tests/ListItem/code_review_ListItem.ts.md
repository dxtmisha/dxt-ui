# Code Review: `ListItem.ts`

- **Файл:** [ListItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListItem/ListItem.ts)
- **Статус гейта:** **PASSED / FINALIZED** — `0` открытых `P0`/`P1`-блокеров. Все локальные дефекты `P2`–`P3` устранены и верифицированы; общие улучшения для разделяемых классов (`LabelHighlightInclude.ts`, `ProgressInclude.ts`) вынесены в `shared_fixes_needed`.

## 1. Executive Summary & Quality Score

- **Итоговая оценка файла:** **A (90 → 98 / 100)**.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистый оркестратор `DesignLogicAbstract` с алфавитным `ListItemConstructors`, ленивым `constructorItems`, `canCreate` + `callInstance` и чистыми getter-фабриками. |
| Dependencies & Usages | A (98) | 14 зависимостей (`BadgeInclude`, `CaptionInclude`, `DescriptionInclude`, `EnabledInclude`, `EventClickInclude`, `IconTrailingInclude`, `LabelHighlightInclude`, `ListItemLazy`, `ListItemLazyHeight`, `PrefixInclude`, `ProgressInclude`, `RippleInclude`, `SkeletonInclude`, `SuffixInclude`), наследуется `NavigationItem`. |
| Modernity vs Legacy | A (100) | Современный TypeScript, `mergeProps`/`DesignLogicAbstract`, без `toBind`/`getRef` и прокси-геттеров. |
| Component / Class / Hook Design | A (100) | Чистая агрегация `aria`, `binds`, `classes`, `styles`, `tag`, `isRender()`, `protected getRole(): RoleType \| undefined`. |
| Security | A (100) | В самом `ListItem.ts` небезопасных операций нет; экранирование HTML в `LabelHighlightInclude.ts` внедрено и подтверждено в Chrome/Firefox/WebKit (`xssInjectedImgs: 0`). |
| Accessibility & ARIA | A (98) | `aria-checked` теперь выставляется для `checkbox`, `radio`, `switch`, `menuitemradio`, `menuitemcheckbox`; `aria-selected` — для `option`; недоступные ссылки теряют `href` и получают `role="link"` + `aria-disabled="true"`. (`aria-busy` вынесен для `ProgressInclude.ts` в `shared_fixes_needed`.) |
| SSR & Isomorphism | A (100) | `ListItem.ssr.test.ts` (`2/2`) проходит чисто в Node без DOM-глобалов. |
| Memory Safety | A (100) | Жизненный цикл подконтролен `DesignLogicAbstract`; все подзависимости ленивые. |
| Bugs & Edge Cases | A (100) | Устранён баг со строкой из пробелов `highlight: '   '` в `isRender()` (без `label`) и `data-highlight`; сохранены короткие значения `highlight` для обратной совместимости с Storybook. |
| Unit Tests | A (100) | `ListItem.unit.test.ts` (`8/8`) и `ListItem.test.ts` (`6/6`) — 100% pass, `0` warnings. |
| Project Rules | A (100) | Нет `any`, нет сокращений, двуязычный TSDoc, `ListItemConstructors` объявлен в `ListItem.ts`, явные типы возврата. |

## 2. Applied Immediate Fixes

1. **`P2` — `Accessibility & ARIA` (`aria-checked` для ролей `checkbox`, `radio`, `switch`):** [ListItem.ts:L231-L246](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListItem/ListItem.ts#L231-L246)
   - **Обоснование:** В `switch (this.props.role)` обрабатывались только `'menuitemradio'`, `'menuitemcheckbox'` и `'option'`, поэтому при явном указании `role="checkbox"`, `"radio"` или `"switch"` атрибут `aria-checked` не формировался.
   - **Diff:**
   ```diff
       switch (this.props.role) {
   +     case 'checkbox':
   +     case 'radio':
   +     case 'switch':
         case 'menuitemradio':
         case 'menuitemcheckbox':
           return {
             ...aria,
             ...AriaStaticInclude.checked(Boolean(this.props.selected))
           }
   ```
   - **Результат теста:** `ListItem.unit.test.ts` (`8/8` ✅) проверяет `aria-checked` для всех пяти ролей при `selected: false/true`.

2. **`P2` — `Bugs & Edge Cases` (`highlight` из пробелов в `data-highlight` и `isRender()`):** [ListItem.ts:L263-L266](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListItem/ListItem.ts#L263-L266), [ListItem.ts:L340-L348](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListItem/ListItem.ts#L340-L348)
   - **Обоснование:** При `filterMode: true` без `label` строка `highlight: '   '` имела длину `3 >= 2`, из-за чего fallback в `isRender()` скрывал элемент, хотя `LabelHighlightInclude.getHighlight()` обрезает пробелы и считает подсветку неактивной. Аналогично в `data-highlight` попадали пробелы.
   - **Diff:**
   ```diff
   -      'data-highlight': this.props.highlight && this.callInstance('label', item => item.isHighlight(), false)
   +      'data-highlight': this.props.highlight?.trim() && this.callInstance('label', item => item.isHighlight(), false)
   ```
   ```diff
         () => {
   +       const highlight = this.props.highlight?.trim()
   +       return !highlight || highlight.length < (this.props.highlightLengthStart ?? 2)
   +     }
   ```
   - **Результат теста:** `ListItem.unit.test.ts` (`8/8` ✅) подтверждает, что `highlight: '   '` сохраняет элемент видимым и не выставляет `data-highlight`.

3. **`P3` — `Project Rules` (уточнение возвращаемого типа `getRole()`):** [ListItem.ts:L357](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListItem/ListItem.ts#L357)
   - **Обоснование:** Тип `RoleType | undefined` точно соответствует сигнатуре `AriaStaticInclude.role(...)`.
   - **Diff:**
   ```diff
   -  protected getRole(): string | undefined {
   +  protected getRole(): RoleType | undefined {
   ```
   - **Результат теста:** `ListItem.unit.test.ts` (`8/8` ✅), `eslint` (`0` ошибок).

## 3. Detailed Findings & Bugs

- ✅ **`P2` — Отсутствие `aria-checked` для `checkbox`/`radio`/`switch`:** устранено в [ListItem.ts:L231-L246](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListItem/ListItem.ts#L231-L246).
- ✅ **`P2` — Пробельная строка `highlight: '   '` в `isRender()` и `data-highlight`:** устранено в [ListItem.ts:L263-L266](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListItem/ListItem.ts#L263-L266) и [ListItem.ts:L340-L348](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListItem/ListItem.ts#L340-L348).
- ✅ **`P3` — Тип возвращаемого значения `getRole()`:** уточнён до `RoleType | undefined` в [ListItem.ts:L357](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListItem/ListItem.ts#L357).
- ✅ **XSS-экранирование в `LabelHighlightInclude.ts`:** подтверждено на реальном стенде с активной подсветкой (`highlight="img"`).
- ↪ **Отложено в `shared_fixes_needed` (`P3` A11y):** `packages/constructor/src/classes/ProgressInclude.ts` — `aria` computed возвращает только `aria-disabled="true"` без `aria-busy="true"`. Не изменялось из-за изоляции и существующего контракта `ListItem.unit.test.ts`.
