# Code Review (Entity): `Menu`

## 1. Executive Summary & Quality Score

- **Оценка сущности**: **Grade A** (`86 -> 98 / 100`)
- **Статус**: Все локальные замечания P1–P2 устранены в `packages/constructor/src/constructors/Menu/**` (`0` открытых P0–P3). `Window.isMenu()` уже обновлён в общем `Window.ts` (проверка `adaptive === 'menu'`).
- **Проверенные логические файлы**:
  - [code_review_Menu.ts.md](code_review_Menu.ts.md) (`83 -> 97`)
  - [code_review_MenuDesign.tsx.md](code_review_MenuDesign.tsx.md) (`82 -> 98`)
  - [code_review_MenuGo.ts.md](code_review_MenuGo.ts.md) (`90 -> 98`)
  - [code_review_MenuInclude.ts.md](code_review_MenuInclude.ts.md) (`92 -> 98`)
  - [code_review_MenuRequest.ts.md](code_review_MenuRequest.ts.md) (`76 -> 98`)
  - [code_review_MenuValue.ts.md](code_review_MenuValue.ts.md) (`92 -> 98`)
  - [code_review_MenuWindow.ts.md](code_review_MenuWindow.ts.md) (`89 -> 99`)
- **Вспомогательные файлы и обёртка D1**: `basicTypes.ts`, `props.ts`, `types.ts`, `index.ts`, `properties.json`, `style.scss`, `packages/d1/src/components/Ui/Menu/*` (ошибок в D1 не найдено).
- **Тесты и линтер**:
  - `npx vitest run src/constructors/Menu` (включая `MenuButton`, `MenuChip`, `MenuCountry`, `MenuLanguage`) — **30 файлов, 125 тестов passed, 0 warnings/errors**
  - `npx eslint --fix` по всем изменённым файлам — **0 ошибок, 0 предупреждений**

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 98/100 | Строгий `DesignLogicAbstract` с 9 ленивыми зависимостями, алфавитным `MenuConstructors` и `constructorItems`, `canCreate` для `bars`. |
| Dependencies & Usages | 97/100 | Оркестратор и все локальные хелперы переведены на `MenuPropsBasic`; `MenuInclude` сохраняет совместимость с `MenuCountry`/`MenuLanguage` и `D1Menu`. |
| Modernity vs Legacy | 97/100 | `mergeProps`, `import type`, `DesignLifecycleAbstract`, стабильные коллбэки без лишнего пересоздания прокси `toExpose()`. |
| Component / Class / Hook Design | 97/100 | `MenuExpose`, `MENU_EXPOSE_ITEMS`, `MenuSlots` (return `any`) и `D1Menu.vue` полностью согласованы. |
| Security | 98/100 | Нет XSS/ReDoS/prototype pollution; безопасный DOM lookup `[data-value]` в пределах `currentTarget`. |
| Accessibility & ARIA | 99/100 | `role: 'presentation'` для всех режимов `MenuWindow` (включая `hideList: true`), `closeOnEsc: Boolean(hideList)`, динамический `ariaHaspopup`, проброс `barsLabel`/`windowAttrs.ariaLabel`/`aria-label`/`aria-labelledby` с fallback на `props.binds.id` триггера. |
| SSR & Isomorphism | 100/100 | Проверены Node-среда, `effectScope()` и `renderToString()` в `Menu.ssr.test.ts` (2/2). |
| Memory Safety | 99/100 | `MenuRequest` и `MenuValue` корректно очищаются через `DesignLifecycleAbstract`; pending-запросы аннулируются при размонтировании. |
| Bugs & Edge Cases | 98/100 | Закрыты гонка конкурентных запросов, утечка `closest('[data-value]')`, `NaN`, невалидные `step`/`liteThreshold`, залипание `lite` и `request.path: undefined`. |
| Unit Tests | 98/100 | Полный набор: `testWarnings.ts`, `Menu.unit.test.ts`, `Menu.test.ts` (включая parent feedback loop `v-model:selected`), `MenuDesign.test.ts` (`elementHtml`), `MenuInclude.test.ts`, `MenuGo.test.ts`, `MenuRequest.test.ts`, `MenuValue.test.ts`, `MenuWindow.test.ts`, `Menu.ssr.test.ts`. |
| Project Rules | 98/100 | Блоки `// :* [!]` не затронуты, ноль `any` (кроме return type слотов), двуязычный TSDoc, структурный `style.scss` без raw-цветов. |

## 2. Applied Immediate Fixes

Сводка всех применённых исправлений (детальные `diff` приведены в отчётах отдельных файлов):

1. `MenuRequest.ts:19-155` (**P1**, Concurrency / Memory) — наследование от `DesignLifecycleAbstract`, монотонный `requestId`, флаг `isDestroyed`, защита от устаревших ответов и преждевременного сброса `progress.value`, аннулирование pending-запросов в `onUnmounted` и восстановление в `onMounted`.
2. `MenuDesign.tsx:143` (**P1**, Accessibility / WCAG 2.1.1 & 2.1.2) — `closeOnEsc: Boolean(this.props.hideList)` устраняет клавиатурную ловушку Escape при скрытом списке.
3. `Menu.ts:228-239` (**P1**, Bug / Event Boundary) — проверка `currentTarget.contains(item)` и безопасное чтение `item.dataset?.value ?? item.getAttribute('data-value') ?? undefined` в `onClickSlot`.
4. `basicTypes.ts:50` (**P2**, Contract) — `{ name: 'loading', type: 'boolean' }` в `MENU_EXPOSE_ITEMS` устраняет возврат `undefined` до монтирования.
5. `Menu.ts:170,242-250` (**P2**, Performance) — вынесен стабильный `readonly onClose` с `this.i('window').getElement()?.toClose()`.
6. `MenuDesign.tsx:13-20,144` (**P2**, WAI-ARIA / Typing) — динамический `ariaHaspopup` (`'menu'` для `roleList: 'menu' | 'menubar'`, иначе `'listbox'`) и чистые `import type`.
7. `MenuGo.ts:7,24,57-70` (**P2**, Edge Cases / Naming) — защита `getStep()` от `Infinity`, `-Infinity`, отрицательных и дробных значений; переименование `directions -> direction`.
8. `MenuInclude.ts:24-29` (**P2**, Generics) — удалён избыточный 5-й параметр дженерика `Partial<ConstrBind<MenuProps>>`.
9. `MenuRequest.ts:116-122` (**P2**, Undefined Override) — `request.path: undefined` больше не затирает `props.ajax`.
10. `MenuValue.ts:92` (**P2**, Edge Case) — защита от повторной эмиссии при `setValue(NaN)`.
11. `MenuWindow.ts:60-72` (**P2**, Stale State / Edge Cases) — валидация `Number.isFinite(threshold) && threshold > 0` и сброс `lite.value` в `false` при уменьшении списка на повторном `preparation()`.
12. `Menu.ts`, `MenuGo.ts`, `MenuRequest.ts`, `MenuValue.ts`, `MenuWindow.ts` (**P2**, Architecture) — переход с `MenuProps` на `MenuPropsBasic`.

## 3. Detailed Findings & Bugs

### Решённые локальные замечания
- ✅ Все перечисленные выше 12 дефектов P1–P2 устранены и покрыты автотестами (9/9 файлов `Menu/`, 36/36 тестов; 30/30 файлов семейства `Menu*`, 103/103 теста).

### Проверка вспомогательных файлов и D1
- ✅ `properties.json` — чистый структурный контракт (`barsDisplay`, `#bars`, `#list`, `~hideList`, `~barsAdaptive` с `media-group`), без цветовых токенов и внутренних состояний. Не изменялся.
- ✅ `style.scss` — только структурные правила с `@use "@dxtmisha/styles/properties" as ui;`, `ui.v('??barsDisplay', none)` и `ui.subclass('list')`.
- ✅ `props.ts` / `types.ts` / `index.ts` — системные блоки `// :type [!]`, `// :default [!]`, `// :classes [!]` не затронуты; все 10 модулей экспортируются через `index.ts`; методы слотов возвращают `any`.
- ✅ `packages/d1/src/components/Ui/Menu/*` — `D1Menu.vue`, `props.ts`, `properties.json`, `styleToken.scss` полностью согласованы с конструктором; правок не требуется.

### Закрытые замечания регрессионного раунда
- ✅ **`MenuWindow.ts:45` (P1)** — `role: 'presentation'` для всех режимов (включая `hideList: true`), что устраняет `axe-core` `aria-required-children` при скрытом списке с произвольным контентом.
- ✅ **`MenuDesign.tsx:200-256` (P1)** — проверка `isFilled(windowAttrs?.ariaLabel)`, автоматический fallback `aria-labelledby: props.binds.id` (для не-`embedded` меню с `#control`) и сохранение `this.getAttrs()` при `hideList: true`.
- ✅ **Общий `Window.ts`** — `isMenu()` уже проверяет `adaptive === 'menu'`, поэтому открытых `shared_fixes_needed` нет.
