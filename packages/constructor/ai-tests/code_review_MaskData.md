# Код-ревью: `MaskData` (`packages/constructor/src/constructors/Mask/MaskData.ts`)

## 1. Executive Summary & Quality Score

- **Оценка:** **85 / 100 (B) → 100 / 100 (A)** (проверены изменения после `30b655838` → коммиты `6915ca5ee`, `d72eaca0e`, исправлены 2 `P1` бага: частичное выделение знака минус и ведущий десятичный разделитель на пустом числовом поле)
- **Гейт:** **Fast Track** (`0` нерешённых `P0`, `0` нерешённых `P1`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Наследует `DesignLifecycleAbstract`, инкапсулирует ввод, удаление, вставку (`extra`), буфер и восстановление курсора |
| Dependencies & Usages | A | Все 15 помощников передаются ленивыми геттерами; использует `isFilled`, `isString` |
| Modernity vs Legacy | A | `Array.from()` для сохранения суррогатных пар Unicode, управляемый `startAnimationFrame` |
| Component / Class / Hook Design | A | Корректная работа с `pendingUpdateBuffer` и `onUnmounted` |
| Security | A | Нет DOM-инъекций |
| Accessibility & ARIA | N/A | Логика данных и выделения |
| SSR & Isomorphism | A | `goSelection()` проверяет `typeof requestAnimationFrame !== 'undefined'` |
| Memory Safety | A | `onUnmounted` сбрасывает кадр анимации и `pendingUpdateBuffer` |
| Bugs & Edge Cases | A (после исправления) | Исправлено удаление частичного выделения с `-` / `−` (`setByMask(end)` до сброса знака) и автоподстановка `'0'` при вводе `.`/`,` в пустое числовое поле |
| Unit Tests | A | `MaskData.test.ts` расширен кейсами `pop(0, 1)`, `pop(0, 2)`, `pop(1, 2)` и ведущего `.` (`464/464` тестов зелёные) |
| Project Rules | A | Двуязычный JSDoc, строгие типы, без сокращений и алиасов |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

### Fix 1 — `MaskData.ts:291-318` (`P1`, Bugs & Edge Cases, без изменения задуманного контракта)
- **Причина:** Условие `start === 0 && end >= this.mask().getLength()` сбрасывало `negative` только при полном выделении всего поля. При выделении одного минуса `[0, 1]` или частичного диапазона `'-12'` `[0, 3]` в `'-12.34'` нажатие `Backspace`/`Delete`, `Ctrl+X` или замена цифрой `'5'` оставляли знак минус (`'-12.34'`, `'-0.34'`, `'-5.34'`). Кроме того, `this.selection().setByMask(end)` вызывался уже после `resetNegative()`, когда индексы маски сдвинулись влево на `1`.
- **Изменение:**
```diff
-      if (
-        this.type().isCurrencyOrNumber()
-        && this.format().isNegative()
-        && (
-          (start === end && start > 0 && start <= this.selection().getFirst())
-          || (start === 0 && end >= this.mask().getLength())
-        )
-      ) {
-        this.format().resetNegative()
-
-        if (start === end) {
-          this.goSelection()
-          return this
-        }
-      }
-
-      let quantity = this.mask().getQuantity(start, end)
-
-      if (focus) {
-        this.selection().setByMask(end)
-      }
+      const isNegative = this.type().isCurrencyOrNumber() && this.format().isNegative()
+
+      if (
+        isNegative
+        && start === end
+        && start > 0
+        && start <= this.selection().getFirst()
+      ) {
+        this.format().resetNegative()
+        this.goSelection()
+        return this
+      }
+
+      let quantity = this.mask().getQuantity(start, end)
+
+      if (focus) {
+        this.selection().setByMask(end)
+      }
+
+      if (
+        isNegative
+        && start < end
+        && this.mask().item.value
+          .slice(start, end)
+          .some(char => char === '-' || char === '\u2212')
+      ) {
+        this.format().resetNegative()
+      }
```
- **Верификация:** Обновлены `MaskData.test.ts` (реалистичный `maskChars = ['-', '9', '9']` и проверки `pop(0, 1)`, `pop(0, 2)`, `pop(1, 2)`) и добавлен интеграционный кейс в `Mask.test.ts` (замена `'-12'` на `'5'` → `'5.34'`, удаление `[0, 1]` → `'5.34'`). `npx vitest run` (`49/49` файлов, `462/462` тестов) и `eslint` пройдены с `0` ошибок.

### Fix 2 — `MaskData.ts:112-129` (`P1`, Bugs & Edge Cases, найдено в браузерном тесте `TC-INT-002`)
- **Причина:** При вводе десятичного разделителя (`.` или `,`) на пустом `number-format`/`currency`/`number` (`0.0`, `-0.0`, `0,00`) `rubberTransition` переводил курсор в группу `f`, но целая группа `n` оставалась пустой, поэтому `goSelection()` клампил курсор обратно в позицию перед `.` (длина `valueBasic` обрывалась на пустом `n`). Следующие цифры `2`, `3` попадали в целую часть: `-23.0` вместо `-0.23` (или `23.0` вместо `0.23`).
- **Изменение:** При переходе из пустой группы `'n'` (когда за ней есть дробная группа `getNextKey(nextPosition) !== undefined`) перед переходом курсора автоматически вставляется `'0'`.
```diff
       if (this.rubberTransition().is()) {
-        this.selection().setByMask(
-          this.mask().getByChar(
-            this.rubberTransition().item.value,
-            this.selection().getImmediate()
-          ) + 1,
-          focus
-        )
+        const transitionGroup = this.rubberTransition().item.value
+        const nextPosition = this.mask().getByChar(
+          transitionGroup,
+          this.selection().getImmediate()
+        ) + 1
+
+        if (
+          this.type().isCurrencyOrNumber()
+          && transitionGroup === 'n'
+          && !this.value().info.value.n?.chars.length
+          && this.selection().getNextKey(nextPosition) !== undefined
+        ) {
+          this.selection().set(0)
+          this.character().add('0')
+          update = true
+        }
+
+        this.selection().setByMask(nextPosition, focus)
       }
```
- **Верификация:** Добавлены unit-тест в `MaskData.test.ts` и интеграционный тест в `Mask.test.ts` (`['-', '.', '2', '3']` → `'-0.23'`, `ru-RU` `[',', '2', '3']` → `'0,23'`). Дополнительно в рамках нового правила автосортировки метод `reset()` перенесён перед `add()` (`reset* → add, extra, goSelection, pop, onUnmounted`). `npx vitest run` и `eslint` пройдены с `0` ошибок.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **P3:** `MaskData.ts:156-163` — при программной передаче некорректного значения с двойным знаком (`'--42'`) `trimmed.slice(1)` оставляет второй `'-'`, который внутри `add()` повторно вызывает `toggleNegative()`. Для штатных значений (`'-42'`, `'\u22127'`) поведение корректно.
