# Код-ревью: `MapControlsDesign.tsx`

## 1. Резюме и оценка качества

- **Оценка**: **A — 71 → 100 / 100** (исправлены 2 неповеденческих бага `P1` и применены 2 улучшения `P2`)
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`)
- **Файл**: [MapControlsDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControls/MapControlsDesign.tsx)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Наследует `DesignConstructorAbstract`, инкапсулирует рендер кнопок в `renderActionButton` и авто-контролов в `renderAutoControls`; маркеры `// :classes [!]` не затронуты |
| Dependencies & Usages | A | Корректно интегрирован с `D1MapControls.vue`, передаёт `key` (`'fitMarkers'`, `'fullscreen'`) в `components.render` для поддержки `compMod` |
| Modernity vs Legacy | A | Использует `h`, `mergeProps`, `ConstrBind`, `callInstanceArray` без устаревших `toBind`/`getRef` |
| Component / Class / Hook Design | A | `ref: this.element` привязан к корню, scoped-слот `#default` получает `{ disabled, isFullscreen }`, порядок методов выровнен по алфавиту |
| Security | A | Отсутствуют `v-html` и небезопасные вставки |
| Accessibility & ARIA | A | Нативный фолбэк `<button>` больше не получает невалидные HTML-атрибуты `icon` и `selected`; при отсутствии подключённой кнопки отображается локализованный `fallbackLabel` |
| SSR & Isomorphism | A | Полностью детерминированный рендер в Node SSR без DOM-глобалов |
| Memory Safety | A | Нет подписок и утечек; при наличии слота `#default` авто-контролы не инстанцируются |
| Bugs & Edge Cases | A | Исправлено «залипание» дочерних авто-контролов при реактивном переключении `show*` с `true` на `false` и утечка компонентных пропов в DOM на нативном `<button>` |
| Unit Tests | A | Покрыто в [MapControlsDesign.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControls/__tests__/MapControlsDesign.test.ts), [MapControls.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControls/__tests__/MapControls.test.ts) и [MapControls.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControls/__tests__/MapControls.ssr.test.ts) |
| Project Rules | A | Двуязычный JSDoc (EN / RU), строгий алфавитный порядок методов (`initClasses`, `initExpose`, `initRender`, `initStyles`), отсутствие сокращений |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

### Исправление 1 — Реактивное скрытие авто-контролов при переключении `showZoom` / `showGeolocation` / `showMapType` / `showScale` из `true` в `false`
- **Файл и строки**: `packages/constructor/src/constructors/MapControls/MapControlsDesign.tsx:114-174`
- **Критичность**: `P1` (неповеденческий баг реактивности)
- **Категория**: Bugs & Edge Cases / Reactivity
- **Обоснование**: `DesignLogicAbstract.callInstance` пропускает повторную проверку `canCreate` для уже созданного экземпляра (`this.hasInstance(name) === true`), позволяя существующему подклассу самому управлять отображением. Однако `MapControl*Include.is` проверяет только регистрацию компонента (`this.components?.is(this.name)`), не зная о флагах `show*` родительского `MapControls`. В результате после первичного показа (`showZoom: true` и т.д.) последующее переключение флага в `false` оставляло контрол и обёртку `.__item` смонтированными в DOM навсегда. Заменено на `callInstanceArray(..., item => item.render(undefined, undefined, () => this.item.is*Shown() && item.is))`: сохраняется ленивое создание через `canCreate` при изначальном `false` и обеспечивается корректное скрытие и удаление пустой обёртки `.__item` при переключении `true -> false`.
- **Diff**:
```diff
     const primaryControls: VNode[] = [
-      ...this.item.callInstance('mapControlZoom', item => item.render(), []),
-      ...this.item.callInstance('mapControlGeolocation', item => item.render(), []),
-      ...this.item.callInstance('mapControlMapType', item => item.render(), [])
+      ...this.item.callInstanceArray(
+        'mapControlZoom',
+        item => item.render(undefined, undefined, () => this.item.isZoomShown() && item.is)
+      ),
+      ...this.item.callInstanceArray(
+        'mapControlGeolocation',
+        item => item.render(undefined, undefined, () => this.item.isGeolocationShown() && item.is)
+      ),
+      ...this.item.callInstanceArray(
+        'mapControlMapType',
+        item => item.render(undefined, undefined, () => this.item.isMapTypeShown() && item.is)
+      )
     ]
...
-    children.push(...this.item.callInstance('mapControlScale', item => item.render(), []))
+    children.push(
+      ...this.item.callInstanceArray(
+        'mapControlScale',
+        item => item.render(undefined, undefined, () => this.item.isScaleShown() && item.is)
+      )
+    )
```
- **Результат проверки**: Проверено интеграционным тестом в `MapControls.test.ts` (переключение всех 4 флагов `true -> false -> true` с проверкой размонтирования контролов и удаления пустого `.d1-mapControls__item`).

### Исправление 2 — Устранение утечки невалидных HTML-атрибутов `icon` и `selected` на нативном `<button>`
- **Файл и строки**: `packages/constructor/src/constructors/MapControls/MapControlsDesign.tsx:99-105`
- **Критичность**: `P1` (неповеденческий баг валидности DOM/HTML)
- **Категория**: Bugs & Edge Cases / Accessibility & ARIA
- **Обоснование**: При рендере резервного нативного `<button>` (когда `components.button` не подключён) в DOM попадали компонентные пропы `icon` (строка или `[object Object]`) и `selected="false"`/`"true"`, не являющиеся валидными атрибутами HTML `<button>`. Создаётся неглубокая копия `nativeBinds` с удалением `icon` и `selected`, не затрагивая передачу этих пропов в подключённый UI-компонент `button`.
- **Diff**:
```diff
+    const nativeBinds = { ...mergedBinds }
+    delete nativeBinds.icon
+    delete nativeBinds.selected
+
     return [
-      h('button', { key, ...mergedBinds }, fallbackLabel)
+      h('button', { key, ...nativeBinds }, fallbackLabel)
     ]
```
- **Результат проверки**: Проверено в `MapControls.test.ts` (для нативного фолбэка и подключённого `MockButton`) и в `MapControls.ssr.test.ts`.

### Исправление 3 — Каноническая типизация параметра `binds: ConstrBind` в `renderActionButton`
- **Файл и строки**: `packages/constructor/src/constructors/MapControls/MapControlsDesign.tsx:2-7`, `79-83`
- **Критичность**: `P2`
- **Категория**: Typing Ergonomics / Project Rules
- **Обоснование**: Тип `Record<string, unknown>` заменён на канонический тип экосистемы `ConstrBind` из `@dxtmisha/functional` (согласовано с `MapControls.ts` и `MapControlZoomDesign.tsx`).
- **Результат проверки**: Vitest и ESLint пройдены без ошибок.

### Исправление 4 — Упорядочивание защищённых методов по алфавиту
- **Файл и строки**: `packages/constructor/src/constructors/MapControls/MapControlsDesign.tsx:180-243`
- **Критичность**: `P2`
- **Категория**: Project Rules / Ordering
- **Обоснование**: Методы видимости `protected` упорядочены строго по алфавиту: `initClasses`, `initExpose`, `initRender`, `initStyles` (в соответствии с правилами `@dxtmisha/functional-basic`).
- **Результат проверки**: Vitest (5 файлов, 10/10 тестов) и ESLint (0 ошибок, 0 предупреждений) пройдены.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Нерешённых замечаний уровней `P0`–`P3` нет.
