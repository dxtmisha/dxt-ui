# Code Review: `MenuGo.ts`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A** (`90 -> 98 / 100`)
- **Статус**: Все замечания P2 исправлены на месте; 0 нерешённых проблем.
- **Область**: `packages/constructor/src/constructors/Menu/MenuGo.ts`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 98/100 | Небольшой одноответственный класс навигации, чистые фабрики-геттеры `() => ListDataRef`, `() => MenuValue`. |
| Dependencies & Usages | 98/100 | Переведён на `MenuPropsBasic`; нет лишних рантайм-зависимостей. |
| Modernity vs Legacy | 98/100 | Лаконичный современный TypeScript с явными типами. |
| Component / Class / Hook Design | 98/100 | Конструктор не вызывает геттеры; корректный порядок методов. |
| Security | N/A | Чистая логика навигации по индексам. |
| Accessibility & ARIA | N/A | Не управляет DOM/ARIA напрямую. |
| SSR & Isomorphism | 100/100 | Полностью изоморфен, без браузерных глобалов. |
| Memory Safety | 100/100 | Не хранит подписок, таймеров или DOM-ссылок. |
| Bugs & Edge Cases | 98/100 | `getStep()` теперь защищён от `Infinity`, `-Infinity`, отрицательных и дробных значений; falsy-значения `0` и `false` сохраняются. |
| Unit Tests | 98/100 | Покрыты `previous`, `next`, строковый `step`, `0`, `NaN`, `Infinity`, `-Infinity`, `-2`, `0.5`, `2.9`, `0`, `false`, `undefined`. |
| Project Rules | 98/100 | Ноль `any`, двуязычный TSDoc, корректное единственное число параметра `direction`. |

## 2. Applied Immediate Fixes

### Фикс 1: `packages/constructor/src/constructors/Menu/MenuGo.ts:7,24,57-70` — P2 (Edge Cases / Typing / Naming)
- **Причина**: `Number(this.props.step) || 1` пропускал `Infinity` (бесконечный прыжок в конец/начало), отрицательные числа (инверсия `next`/`previous`) и дробные числа (`1.5` не находится в `mapItems` и зацикливает на `0`). Параметр `directions` имел множественное число для скалярного множителя.
- **Изменение**:
```diff
-import type { MenuProps } from './props'
+import type { MenuPropsBasic } from './props'
...
   constructor(
-    protected readonly props: Readonly<MenuProps>,
+    protected readonly props: Readonly<MenuPropsBasic>,
     protected readonly data: () => ListDataRef,
     protected readonly value: () => MenuValue
   ) {
...
   protected getStep(): number {
-    return Number(this.props.step) || 1
+    const step = Number(this.props.step)
+
+    return Number.isFinite(step) && step >= 1 ? Math.trunc(step) : 1
   }
...
-  protected go(directions: number): NumberOrStringOrBoolean | undefined {
-    const value = this.data().getSelectedByStep(this.getStep() * directions)
+  protected go(direction: number): NumberOrStringOrBoolean | undefined {
+    const value = this.data().getSelectedByStep(this.getStep() * direction)
```
- **Результат тестов**: `MenuGo.test.ts` (3/3) — зелёные, включая проверку `Infinity`, `-Infinity`, `-2`, `0.5`, `NaN`, `2.9`.

## 3. Detailed Findings & Bugs

1. ✅ **P2 — Невалидные значения `step` (`Infinity`, отрицательные, дробные) в `getStep()` (`MenuGo.ts:57-59`)**:
   - *Статус*: Исправлено через `Number.isFinite(step) && step >= 1 ? Math.trunc(step) : 1`.
2. ✅ **P2 — Имя параметра `directions` во множественном числе (`MenuGo.ts:69`)**:
   - *Статус*: Переименовано в `direction`.
3. ✅ **P2 — Использование `MenuProps` вместо `MenuPropsBasic` (`MenuGo.ts:7,24`)**:
   - *Статус*: Исправлено.
