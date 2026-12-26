# Code Review: `MenuChipDesign.tsx`

## 1. Executive Summary & Quality Score

- **Оценка**: **A** (`93 -> 98 / 100`)
- **Файл**: `packages/constructor/src/constructors/MenuChip/MenuChipDesign.tsx` (105 строк)
- **Роль**: Дизайн-адаптер `MenuChip`, наследующий `MenuTriggerDesignAbstract`, связывающий `ChipInclude`, классы подэлементов и экспонируемый API.

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | 100/100 | Чистое наследование `MenuTriggerDesignAbstract` без дублирования методов рендера; системная метка `// :classes [!]` сохранена. |
| Dependencies & Usages | 100/100 | Согласован с `MenuChip`, `ChipInclude`, `MenuChipComponents`, `MenuChipExpose`, `MenuChipClasses`, `MenuChipEmits`. |
| Modernity vs Legacy | 100/100 | Нет `toBind`/`toBinds`, `getRef` или устаревших обёрток. |
| Component / Class / Hook Design | 100/100 | После фикса порядок `protected` методов строго алфавитный (`trigger` getter -> `initClasses` -> `initExpose`), порядок spread в `initExpose` согласован с `MenuButtonDesign.tsx`. |
| Security | N/A | Пользовательский вывод выполняется базовым `MenuTriggerDesignAbstract` через текстовые VNode без `v-html`/`innerHTML`. |
| Accessibility & ARIA | 95/100 | Наследует `renderControl` (`onFocus`, `onBlur`, `props.binds`) и `renderInput` (`disabled`, `form`) из `MenuTriggerDesignAbstract`. |
| SSR & Isomorphism | 100/100 | Без прямых обращений к DOM API; проверено в Node SSR (`MenuChip.ssr.test.ts`). |
| Memory Safety | 100/100 | Собственных слушателей, таймеров и наблюдателей нет. |
| Bugs & Edge Cases | 98/100 | Проверены ключи `value.expose()`, `validation.expose()` и `menu.expose` — пересечений имён нет; `elementHtml` типизирован как `HTMLInputElement` и указывает на скрытый `<input type="hidden">`. |
| Unit Tests | 95/100 | Покрыт `MenuChipDesign.test.ts` (7 тестов: форматирование метки, `0`, пустой `labelSeparator`, пустой объект `icon: {}`, `disabled`/`form` на скрытом `<input>`, `elementHtml`, `initClasses`, слоты). |
| Project Rules | 100/100 | Ноль `any`, полная двуязычная TSDoc, `// :classes [!]` не изменён, ESLint `0` ошибок/предупреждений. |

## 2. Applied Immediate Fixes

### 1. `MenuChipDesign.tsx:72-104` — `P2` (Project Rules / Member Ordering & Consistency)
- **Причина**: метод `protected initExpose()` располагался перед `protected initClasses()`, что нарушает правило алфавитной сортировки методов внутри группы видимости `protected` (`functional-basic` coding standards). Дополнительно порядок spread в `initExpose()` приведён в полное соответствие с `MenuButtonDesign.tsx` (`value` -> `validation` -> `menu` -> `toFocus`).
- **Изменение**:
```diff
-  protected initExpose(): EXPOSE {
-    return {
-      ...this.item.i('menu').expose,
-      ...this.item.i('value').expose(),
-      ...this.item.i('validation').expose(),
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
- **Проверка**: `npx vitest run src/constructors/MenuChip` (`4 passed, 21 passed, 0 warnings`), `npx eslint --fix` (`0` ошибок).

## 3. Detailed Findings & Bugs

- **✅ `P2` (`MenuChipDesign.tsx:72-104`)**: Нарушен алфавитный порядок методов `initClasses` / `initExpose` и расходился порядок spread в `initExpose()` по сравнению с `MenuButtonDesign.tsx`. Исправлено на месте.
- Открытых дефектов `P0`–`P3` в `MenuChipDesign.tsx` не осталось.
