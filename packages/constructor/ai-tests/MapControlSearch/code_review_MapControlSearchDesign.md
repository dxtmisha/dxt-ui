# Код-ревью: `MapControlSearchDesign.tsx`

## 1. Резюме и оценка качества

- **Оценка**: **A — 91 / 100 -> A — 100 / 100** (все `P2`-замечания исправлены на месте)
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`)
- **Файл**: [MapControlSearchDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearchDesign.tsx)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Тонкий адаптер рендеринга поверх `DesignConstructorAbstract`; вся логика, ARIA и обработчики вынесены в `MapControlSearch` |
| Dependencies & Usages | A | Используется в `D1MapControlSearch.vue`; лишний импорт `isString` удалён |
| Modernity vs Legacy | A | `mergeProps` вместо `toBind`, строгие дженерики `DesignConstructorAbstract`, корректный `ref: this.element` |
| Component / Class / Hook Design | A | Стрелочный хелпер `renderInput`, единая обёртка `#input`, алфавитный порядок `protected`-методов |
| Security | A | Отсутствуют `v-html`, `innerHTML` и небезопасные атрибуты |
| Accessibility & ARIA | A | Все ARIA-атрибуты контейнера (`role="search"`, `aria-label`, `aria-disabled`) и нативного поля (`aria-label`) делегированы оркестратору |
| SSR & Isomorphism | A | Чистый детерминированный VNode-рендеринг без обращений к DOM при рендере |
| Memory Safety | A | Нет подписок, таймеров или утекающих ссылок |
| Bugs & Edge Cases | A | Корректно переключается между `#default`-слотом, встроенным `InputPlace` и нативным `<input type="search">` с IME-защитой |
| Unit Tests | A | Добавлен [MapControlSearchDesign.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/__tests__/MapControlSearchDesign.test.ts) (2/2 пройдено) |
| Project Rules | A | Системные метки `// :classes [!]` не затронуты, двуязычный JSDoc (EN / RU), соблюдён порядок методов |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

### Исправление 1 (`P2`, Architecture & Deduplication) — [MapControlSearchDesign.tsx:1-92](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearchDesign.tsx#L1-L92)
- **Причина**: `renderInput()` содержал дублированную обёртку `h('div', { key: 'input', class: this.classes?.value.input }, ...)`, вычислял строковое значение (`isString`) и собирал inline-атрибут `'aria-label'` с обработчиком `onInput` без IME-защиты прямо в слое дизайна (нарушение правила инкапсуляции ARIA `ai-memory.md` п. 15).
- **Изменение**:
```diff
-  readonly renderInput = (): VNode[] => {
-    const inputNodes = this.item.callInstance('inputPlace', item => item.render(), [])
-
-    if (inputNodes.length > 0) {
-      return [
-        h('div', { key: 'input', class: this.classes?.value.input }, inputNodes)
-      ]
-    }
-
-    const currentValue = this.item.currentValue.value
-    const stringValue = isString(currentValue)
-      ? currentValue
-      : (currentValue?.formattedAddress ?? currentValue?.name ?? '')
-
-    return [
-      h('div', { key: 'input', class: this.classes?.value.input }, [
-        h('input', {
-          'key': 'nativeSearchInput',
-          'type': 'search',
-          'value': stringValue,
-          'placeholder': this.item.getPlaceholder(),
-          'disabled': this.item.isDisabled(),
-          'aria-label': this.item.getPlaceholder(),
-          'onInput': (event: Event) => {
-            const target = event.target as HTMLInputElement | null
-            this.item.onValueUpdate(target?.value ?? '')
-          }
-        })
-      ])
-    ]
-  }
+  readonly renderInput = (): VNode[] => {
+    const inputNodes = this.item.callInstance('inputPlace', item => item.render(), [])
+    const children = inputNodes.length > 0
+      ? inputNodes
+      : [h('input', this.item.getNativeInputBinds())]
+
+    return [
+      h(
+        'div',
+        {
+          key: 'input',
+          class: this.classes?.value.input
+        },
+        children
+      )
+    ]
+  }
```
- **Результат проверки**: Пройдено в `MapControlSearchDesign.test.ts` (2/2), `MapControlSearch.test.ts` (2/2), `MapControlSearch.ssr.test.ts` (2/2).

### Исправление 2 (`P2`, Project Rules — Method Ordering) — [MapControlSearchDesign.tsx:94-156](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearchDesign.tsx#L94-L156)
- **Причина**: `protected`-методы шли в порядке `initExpose`, `initClasses`, `initStyles`, `initRender` вместо алфавитного порядка.
- **Изменение**: Упорядочены по алфавиту: `initClasses`, `initExpose`, `initRender`, `initStyles` (блок `// :classes [!]` сохранён без изменений).
- **Результат проверки**: ESLint — 0 ошибок, Vitest — 15/15 пройдено.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Замечаний уровней `P0`–`P3` после внесённых исправлений не осталось.
