# Code Review: `SwatchDesign.tsx`

Цель: [SwatchDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchDesign.tsx)

## 1. Итоговая сводка и оценка качества

**Оценка:** **97 → 100 / 100 (Grade A)** *(все ранее зафиксированные замечания закрыты; в ходе текущего прохода применён 1 `P2`-фикс для пропуска пустой обёртки `__check` без зарегистрированного компонента `icon`; добавлены модульные и интеграционные тесты)*

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чистый слой рендеринга `DesignConstructorAbstract`, декомпозиция на `readonly renderHeader` и `readonly renderItem`, нулевая утечка бизнес-логики. |
| Dependencies & Usages | A | Использует `h`, `mergeProps`, `getBind`, `isFilled`, `AriaStaticInclude` и оркестратор `Swatch`. |
| Modernity vs Legacy | A | Использует Vue `mergeProps` вместо устаревших `toBind`/`toBinds`; стабильный `key: entry.value` на кнопках. |
| Component / Class / Hook Design | A | Единообразная сборка `buttonProps`, безопасная передача `iconCheck` через `getBind(this.props.iconCheck, 'icon')`, пропуск пустой обёртки `__check` при отсутствии узлов иконки. |
| Security | A | Отрисовка `swatchSecondary` согласована с `Swatch.sanitizeColor()`; отсутствует небезопасный HTML. |
| Accessibility & ARIA | A | Декоративные слои (`swatchSecondary`, `check`, `strike`) скрыты через `AriaStaticInclude.hidden()`, встроенное `image` получает `alt: ''`, список получает `this.item.ariaList`. |
| SSR & Isomorphism | A | Полностью детерминированный VNode-рендеринг без обращений к DOM; подтверждено в `Swatch.ssr.test.ts`. |
| Memory Safety | A | Не регистрирует слушателей, таймеров или глобальных подписок. |
| Bugs & Edge Cases | A | Значения `'0'` в `selectedLabel` и `entry.caption` сохраняются (`.trim()` вместо `isFilled()`), объектный `iconCheck` рендерится корректно, слоты `#label`/`#item`/`#default` не конфликтуют. |
| Unit Tests | A | 4 теста в [SwatchDesign.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/__tests__/SwatchDesign.test.ts) покрывают цветовые/двухцветные/фото/текстовые варианты, `getBind` для `iconCheck`, `strike`, все слоты, структурированный скелетон и `initExpose`. |
| Project Rules | A | Системные метки `// :classes [!]` не изменены, порядок методов и двуязычный EN/RU TSDoc соблюдены, нет `any` и сокращений. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

1. **`packages/constructor/src/constructors/Swatch/SwatchDesign.tsx:161-180`** (`P2`, Component Design / DOM Hygiene)
   - **Причина:** При `slotData.selected && isFilled(this.props.iconCheck)` обёртка `<span class="...__check" aria-hidden="true">` создавалась даже если в `components` не зарегистрирован компонент `'icon'` (`components.render('icon', ...)` возвращал `[]`), оставляя пустой декоративный кружок поверх образца.
   - **Дифф:**
```diff
       if (slotData.selected && isFilled(this.props.iconCheck)) {
-        swatchChildren.push(
-          h(
-            'span',
-            {
-              class: this.classes?.value.check,
-              ...AriaStaticInclude.hidden()
-            },
-            this.components?.render(
-              'icon',
-              mergeProps(
-                this.props.iconAttrs ?? {},
-                getBind(this.props.iconCheck, 'icon')
-              )
-            ) ?? []
-          )
-        )
+        const checkNodes = this.components?.render(
+          'icon',
+          mergeProps(
+            this.props.iconAttrs ?? {},
+            getBind(this.props.iconCheck, 'icon')
+          )
+        ) ?? []
+
+        if (checkNodes.length > 0) {
+          swatchChildren.push(
+            h(
+              'span',
+              {
+                class: this.classes?.value.check,
+                ...AriaStaticInclude.hidden()
+              },
+              checkNodes
+            )
+          )
+        }
       }
```
   - **Проверка:** `SwatchDesign.test.ts` (4/4), `Swatch.test.ts` (7/7), ESLint — 0 ошибок.

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` нет.
