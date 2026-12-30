# Код-ревью: `MapControlGeolocationDesign.tsx`

## 1. Резюме и оценка качества

- **Оценка**: **A — 86 → 100 / 100** (исправлен 1 неповеденческий баг `P1` и применено 1 улучшение `P2`)
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`)
- **Файл**: [MapControlGeolocationDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlGeolocation/MapControlGeolocationDesign.tsx)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Наследует `DesignConstructorAbstract`, инкапсулирует рендер кнопки в публичном arrow-методе `renderButton` |
| Dependencies & Usages | A | Используется в `D1MapControlGeolocation.vue`, корректно пробрасывает `components.button` и `compMod.geolocation` |
| Modernity vs Legacy | A | Использует `mergeProps`, `h`, без устаревших `toBind`/`getRef` |
| Component / Class / Hook Design | A | `ref: this.element` привязан, маркеры `// :classes [!]` сохранены, защищённые методы отсортированы по алфавиту |
| Security | A | Нет `v-html` и небезопасных DOM-вставок |
| Accessibility & ARIA | A | Нативный `<button>` очищен от невалидных атрибутов `icon` и `loading`, получает `aria-label` и `aria-busy="true"` при загрузке |
| SSR & Isomorphism | A | Детерминированный рендер в Node SSR без DOM-глобалов |
| Memory Safety | A | Нет утечек или сторонних подписок |
| Bugs & Edge Cases | A | Устранена утечка компонентных пропов `icon` и `loading` в DOM при фолбэке на нативный `<button>` |
| Unit Tests | A | Расширен [MapControlGeolocation.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlGeolocation/__tests__/MapControlGeolocation.test.ts) (проверены отсутствие `icon`/`loading` на нативной кнопке и переходы `aria-busy`/`disabled`) |
| Project Rules | A | Двуязычный JSDoc, отсутствие сокращений, алфавитный порядок защищённых методов |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

### Исправление 1 — Устранение утечки невалидных HTML-атрибутов `icon` и `loading` в нативный `<button>`
- **Файл и строки**: `packages/constructor/src/constructors/MapControlGeolocation/MapControlGeolocationDesign.tsx:99-105`
- **Критичность**: `P1` (неповеденческий баг валидности DOM/HTML)
- **Категория**: Bugs & Edge Cases / Accessibility & ARIA
- **Обоснование**: При рендере фолбэка без зарегистрированного компонента `button` объект `binds` содержал компонентные пропы `icon` (`'my_location'` или объект `IconProps`) и `loading` (`boolean`), что приводило к выводу невалидных HTML-атрибутов `<button icon="my_location" loading="false">`. Теперь `icon` и `loading` удаляются из `nativeBinds` перед `h('button', ...)`, не затрагивая передачу этих пропов в подключённый UI-компонент `button`.
- **Diff**:
```diff
+    const nativeBinds = { ...binds }
+    delete nativeBinds.icon
+    delete nativeBinds.loading
+
     return [
-      h('button', { key: 'geolocation', ...binds }, slot ? [slot] : this.item.i('text').mapGeolocation)
+      h('button', { key: 'geolocation', ...nativeBinds }, slot ? [slot] : this.item.i('text').mapGeolocation)
     ]
```
- **Результат проверки**: Подтверждено тестом в `MapControlGeolocation.test.ts` (`expect(button.hasAttribute('icon')).toBe(false)`, `expect(button.hasAttribute('loading')).toBe(false)`).

### Исправление 2 — Упорядочивание защищённых методов по алфавиту
- **Файл и строки**: `packages/constructor/src/constructors/MapControlGeolocation/MapControlGeolocationDesign.tsx:108-164`
- **Критичность**: `P2`
- **Категория**: Project Rules / Ordering
- **Обоснование**: Защищённые методы упорядочены в каноническом алфавитном порядке (`initClasses`, `initExpose`, `initRender`, `initStyles`).
- **Результат проверки**: Vitest и ESLint пройдены (0 ошибок).

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Нерешённых замечаний уровней `P0`–`P3` нет.
