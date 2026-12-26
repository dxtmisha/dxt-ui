# Code Review: `MenuButtonDesign.tsx`

## 1. Executive Summary & Quality Score

- **Оценка**: **A** (`95 -> 98 / 100`)
- **Файл**: `packages/constructor/src/constructors/MenuButton/MenuButtonDesign.tsx`
- **Статус**: Исправлено нарушение порядка `protected`-методов (`initClasses` перенесён выше `initExpose` по алфавиту). Незакрытых проблем `P0`–`P3` в самом файле нет.

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | 100/100 | Наследование от `MenuTriggerDesignAbstract`; ленивое разрешение `trigger` через `this.item.i('button')`; системные метки `// :classes [!]` не затронуты. |
| Dependencies & Usages | 100/100 | Корректные `import type` для типов `ButtonInclude`, `MenuButtonPropsBasic` и контрактов из `./types`. |
| Modernity vs Legacy | 100/100 | Современный TS 5.x, строгая типизация дженериков `COMP`, `EXPOSE`, `CLASSES`, `P`, отсутствие legacy-хэлперов. |
| Component / Class / Hook Design | 100/100 | После исправления `protected`-методы отсортированы строго по алфавиту (`initClasses` -> `initExpose`). Коллизии ключей в `initExpose()` отсутствуют. |
| Security | N/A | Файл не формирует пользовательский HTML/URL и не работает с внешними событиями. |
| Accessibility & ARIA | N/A | ARIA-атрибуты триггера и меню делегированы `MenuTriggerDesignAbstract`, `Button` и `Menu`. |
| SSR & Isomorphism | 100/100 | Отсутствуют обращения к `window`/`document` на этапе конструирования или рендера. |
| Memory Safety | 100/100 | Нет ручных слушателей, таймеров или наблюдателей. |
| Bugs & Edge Cases | 100/100 | `initExpose()` корректно объединяет `value.expose()`, `validation.expose()`, `menu.expose` и `toFocus: () => this.item.focus()`. |
| Unit Tests | 92/100 | Проверено в `MenuButtonDesign.test.ts`, `MenuButton.test.ts` и `MenuButton.ssr.test.ts` (включая наличие всех методов `expose`). |
| Project Rules | 100/100 | Ноль `any`, явные возвращаемые типы, двуязычный TSDoc `English / Russian`, соблюдён порядок членов и методов. |

## 2. Applied Immediate Fixes

### Fix 1 — Сортировка `protected`-методов по алфавиту (`P2`)
- **Файл/строки**: `packages/constructor/src/constructors/MenuButton/MenuButtonDesign.tsx:72-105`
- **Серьёзность**: `P2`
- **Категория**: `Project Rules` / `Component / Class / Hook Design`
- **Обоснование**: В соответствии с правилом порядка методов в классах (`@dxtmisha/functional-basic`), методы одной подгруппы префиксов внутри `protected` должны располагаться в алфавитном порядке (`initClasses` перед `initExpose`).
- **Diff**:
```diff
-  protected initExpose(): EXPOSE {
-    return {
-      ...this.item.i('value').expose(),
-      ...this.item.i('validation').expose(),
-      ...this.item.i('menu').expose,
-      toFocus: () => this.item.focus()
-    } as EXPOSE
-  }
-
   protected initClasses(): Partial<CLASSES> {
     return {
       main: {},
       ...{
         // :classes [!] System label / Системная метка
         label: this.naming.getSubClass('label'),
         separator: this.naming.getSubClass('separator'),
         selected: this.naming.getSubClass('selected')
         // :classes [!] System label / Системная метка
       }
     } as Partial<CLASSES>
   }
+
+  protected initExpose(): EXPOSE {
+    return {
+      ...this.item.i('value').expose(),
+      ...this.item.i('validation').expose(),
+      ...this.item.i('menu').expose,
+      toFocus: () => this.item.focus()
+    } as EXPOSE
+  }
```
- **Результат тестов**: `4 files, 18 tests passed, 0 warnings`; ESLint: `0` ошибок/предупреждений.

## 3. Detailed Findings & Bugs

- **✅ Исправлено (`P2`)**: `MenuButtonDesign.tsx:72-105` — метод `initExpose()` стоял перед `initClasses()`. Переупорядочено по алфавиту (`initClasses` -> `initExpose`).
