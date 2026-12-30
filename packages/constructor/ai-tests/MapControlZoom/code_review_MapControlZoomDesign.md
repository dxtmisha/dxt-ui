# Код-ревью: `MapControlZoomDesign.tsx`

## 1. Резюме и оценка качества

- **Оценка**: **A — 83 → 100 / 100** (исправлен 1 неповеденческий баг `P1` и применены 2 улучшения `P2`)
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`)
- **Файл**: [MapControlZoomDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlZoom/MapControlZoomDesign.tsx)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Наследует `DesignConstructorAbstract`, дедуплицирована логика рендера кнопок через `protected renderButton(...)` при сохранении публичных arrow-методов `renderZoomInButton` / `renderZoomOutButton` / `renderLevel` |
| Dependencies & Usages | A | Используется в `D1MapControlZoom.vue`, корректно пробрасывает `components.button` и `compMod` (`zoomIn` / `zoomOut`) |
| Modernity vs Legacy | A | Использует `mergeProps`, `h`, без `toBind`/`getRef` |
| Component / Class / Hook Design | A | `ref: this.element` привязан, маркеры `// :classes [!]` не затронуты, порядок методов выровнен |
| Security | A | Отсутствует `v-html` и небезопасные вставки |
| Accessibility & ARIA | A | Нативный `<button>` больше не получает невалидный HTML-атрибут `icon`; индикатор `level` получает `this.item.levelBinds` (`aria-live="polite"`, `aria-atomic="true"`) |
| SSR & Isomorphism | A | Полностью детерминированный рендер в Node SSR без обращения к DOM-глобалам |
| Memory Safety | A | Нет утечек и сторонних подписок |
| Bugs & Edge Cases | A | Устранена утечка компонентного пропа `icon` в DOM при фолбэке на нативный `<button>` |
| Unit Tests | A | Расширен [MapControlZoom.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlZoom/__tests__/MapControlZoom.test.ts) (покрыт нативный фолбэк, `MockButton`, `buttonAttrs` и все слоты) |
| Project Rules | A | Двуязычный JSDoc, отсутствие сокращений, алфавитный порядок публичных и защищённых методов |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

### Исправление 1 — Устранение утечки невалидного HTML-атрибута `icon` в нативный `<button>`
- **Файл и строки**: `packages/constructor/src/constructors/MapControlZoom/MapControlZoomDesign.tsx:230-236`
- **Критичность**: `P1` (неповеденческий баг валидности DOM/HTML)
- **Категория**: Bugs & Edge Cases / Accessibility & ARIA
- **Обоснование**: При отсутствии зарегистрированного компонента `button` (фолбэк на нативный `<button>`) объект `binds` содержал компонентный проп `icon: this.props.iconZoomIn` (по умолчанию `'add'` или объект `IconProps`), из-за чего в DOM попадал невалидный HTML-атрибут `<button icon="add">` или `<button icon="[object Object]">`. Теперь `icon` удаляется из копии привязок `nativeBinds` перед вызовом `h('button', ...)`, не затрагивая передачу `icon` в подключённый UI-компонент `button`.
- **Diff**:
```diff
-    return [
-      h('button', { key: 'zoomIn', ...binds }, slot ? [slot] : '+')
-    ]
+    const nativeBinds = { ...binds }
+    delete nativeBinds.icon
+
+    return [
+      h('button', { key: slotName, ...nativeBinds }, slot ? [slot] : fallbackLabel)
+    ]
```
- **Результат проверки**: Проверено тестом в `MapControlZoom.test.ts` (`expect(buttons[0].hasAttribute('icon')).toBe(false)`, `data-icon` в `MockButton` сохранён).

### Исправление 2 — Дедупликация `renderZoomInButton` / `renderZoomOutButton` и привязка `levelBinds`
- **Файл и строки**: `packages/constructor/src/constructors/MapControlZoom/MapControlZoomDesign.tsx:76-123`, `205-237`
- **Критичность**: `P2`
- **Категория**: Architecture & Modularity / Accessibility & ARIA
- **Обоснование**: Выделен общий защищённый метод `renderButton(...)` для двух идентичных 25-строчных блоков рендера кнопок, с сохранением публичных arrow-методов `renderZoomInButton` и `renderZoomOutButton`. В `renderLevel` добавлен `...this.item.levelBinds`.
- **Diff**:
```diff
     return h(
       'span',
       {
         key: 'level',
-        class: this.classes?.value.level
+        class: this.classes?.value.level,
+        ...this.item.levelBinds
       },
       slot ? [slot] : String(zoom)
     )
```
- **Результат проверки**: Vitest (5/5 тестов в `MapControlZoom/__tests__`) и ESLint пройдены без ошибок.

### Исправление 3 — Упорядочивание публичных и защищённых методов по алфавиту
- **Файл и строки**: `packages/constructor/src/constructors/MapControlZoom/MapControlZoomDesign.tsx:76-237`
- **Критичность**: `P2`
- **Категория**: Project Rules / Ordering
- **Обоснование**: Публичные методы упорядочены как `renderLevel`, `renderZoomInButton`, `renderZoomOutButton`; защищённые — как `initClasses`, `initExpose`, `initRender`, `initStyles`, `renderButton`.
- **Результат проверки**: Vitest и ESLint пройдены (0 ошибок).

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Нерешённых замечаний уровней `P0`–`P3` нет.
