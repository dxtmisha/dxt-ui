# Code Review: `MenuWindow.ts`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A** (`89 -> 99 / 100`)
- **Статус**: Все локальные замечания устранены, включая `role: 'presentation'` для `hideList: true` (исправляет `aria-required-children` critical в `axe-core`). 0 открытых P0–P3.
- **Область**: `packages/constructor/src/constructors/Menu/MenuWindow.ts`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 97/100 | Компактный класс конфигурации `Window`, ленивый геттер `() => MenuRequest`. |
| Dependencies & Usages | 98/100 | Переведён на `MenuPropsBasic`; `getExtra()` возвращает `WindowProps`. |
| Modernity vs Legacy | 98/100 | Чистые async arrow-методы с явными возвращаемыми типами. |
| Component / Class / Hook Design | 98/100 | Нет вызовов `this.request()` в конструкторе; порядок членов соблюдён. |
| Security | N/A | Конфигурация жизненного цикла окна. |
| Accessibility & ARIA | 100/100 | `role: 'presentation'` безусловно отключает `aria-modal="true"` (через `adaptive: 'menu'` в `Window.isMenu()`) и устраняет `aria-required-children` при `hideList: true`. |
| SSR & Isomorphism | 100/100 | Полностью изоморфен, без DOM-API. |
| Memory Safety | 100/100 | Не хранит подписок, таймеров или DOM-ссылок. |
| Bugs & Edge Cases | 98/100 | `lite` теперь сбрасывается в `false` при повторном `preparation()` после уменьшения списка; пороги `0`, `-1`, `NaN`, `Infinity` корректно игнорируются. |
| Unit Tests | 98/100 | `MenuWindow.test.ts` (4/4) покрывает ленивость, включение/сброс `lite`, невалидные пороги и уменьшение списка. |
| Project Rules | 98/100 | Ноль `any`, явные возвращаемые типы, двуязычный TSDoc. |

## 2. Applied Immediate Fixes

### Фикс 1: `packages/constructor/src/constructors/Menu/MenuWindow.ts:9,28,60-72` — P2 (Stale State / Edge Cases / Typing)
- **Причина**: Если `preparation()` включал `lite.value = true`, а затем (например, после сокращения списка) вызывался повторно без промежуточного `opening()`/`closing()`, флаг `lite` навсегда оставался `true`. Кроме того, отрицательные пороги (`-1`) и `Infinity`/`NaN` не отсекались явно.
- **Изменение**:
```diff
-import type { MenuProps } from './props'
+import type { MenuPropsBasic } from './props'
...
   constructor(
-    protected readonly props: Readonly<MenuProps>,
+    protected readonly props: Readonly<MenuPropsBasic>,
     protected readonly request: () => MenuRequest
   ) {
...
     const list = request.item.value
+    const threshold = Number(this.props.liteThreshold)
 
     if (
       list
-      && this.props.liteThreshold
-      && Number(this.props.liteThreshold) <= getLength(list)
+      && Number.isFinite(threshold)
+      && threshold > 0
+      && threshold <= getLength(list)
     ) {
       this.lite.value = true
+    } else if (this.lite.value) {
+      this.lite.value = false
     }
```
- **Результат тестов**: `MenuWindow.test.ts` (4/4) — сохраняется `undefined` до первого срабатывания, игнорируются `0`/`-1`/`NaN`/`Infinity`, при уменьшении списка `lite` сбрасывается с `true` на `false`.

### Фикс 2: `packages/constructor/src/constructors/Menu/MenuWindow.ts:45` — P1 (Accessibility / `aria-required-children`)
- **Причина**: При `hideList: true` внутренний `List` не рендерится, а в окне выводятся только `Bars` и произвольные слоты (`#contextTop` / `#contextBottom` / `#footer`). Выставление `role: 'menu'` на контейнере `Window` нарушало WAI-ARIA `aria-required-children` (`axe-core`: critical). При этом `Window.isMenu()` уже возвращает `true` по `adaptive === 'menu'`.
- **Изменение**:
```diff
-      role: this.props.hideList ? 'menu' : 'presentation',
+      role: 'presentation',
```
- **Результат тестов**: `MenuWindow.test.ts` (4/4) проверяет `role: 'presentation'` для обоих режимов (`hideList: false` и `hideList: true`).

## 3. Detailed Findings & Bugs

1. ✅ **P1 — `axe-core` `aria-required-children` при `hideList: true` (`MenuWindow.ts:45`)**:
   - *Статус*: Исправлено переходом на `role: 'presentation'`; `Window.isMenu()` уже определяет меню по `adaptive === 'menu'`.
2. ✅ **P2 — Залипание `lite.value = true` при повторном `preparation()` после уменьшения списка (`MenuWindow.ts:60-72`)**:
   - *Статус*: Исправлено веткой `else if (this.lite.value) { this.lite.value = false }` и валидацией `Number.isFinite(threshold) && threshold > 0`.
3. ✅ **P2 — Использование `MenuProps` вместо `MenuPropsBasic` (`MenuWindow.ts:9,28`)**:
   - *Статус*: Исправлено.
