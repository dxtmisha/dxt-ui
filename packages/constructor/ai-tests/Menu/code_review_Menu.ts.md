# Code Review: `Menu.ts`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A** (`83 -> 97 / 100`)
- **Статус**: Все найденные замечания P1–P2 устранены на месте; 0 нерешённых блокеров.
- **Область**: `packages/constructor/src/constructors/Menu/Menu.ts` (оркестратор `DesignLogicAbstract` для `Menu`).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 98/100 | Чистый `DesignLogicAbstract`, ленивые фабрики `() => this.i(...)`, алфавитные `MenuConstructors` и `constructorItems`, `canCreate` на `bars`. |
| Dependencies & Usages | 96/100 | Переведён с `MenuProps` на `MenuPropsBasic` для дизайн-независимого контракта; нет циклических импортов. |
| Modernity vs Legacy | 96/100 | Стабильный обработчик `onClose` без повторного создания прокси `toExpose()`; нативный `toRef`. |
| Component / Class / Hook Design | 96/100 | Нет прокси-геттеров и пустых заглушек; корректный порядок членов и методов. |
| Security | 98/100 | Нет `v-html`/`innerHTML`/динамических `RegExp`; безопасное чтение `data-value` через DOM API. |
| Accessibility & ARIA | 95/100 | ARIA делегируется дочерним `Window`/`List`; `onClickSlot` не захватывает внешние `[data-value]`. |
| SSR & Isomorphism | 100/100 | Нет прямых обращений к `window`/`document` на этапе инициализации; проверено в `Menu.ssr.test.ts`. |
| Memory Safety | 98/100 | Все реактивные зависимости и жизненный цикл управляются через `DesignLogicAbstract` и `scope`. |
| Bugs & Edge Cases | 97/100 | Исправлены утечка `closest('[data-value]')` за пределы `currentTarget`, безопасное чтение `data-value` (включая `""` и не-HTMLElement) и стабильная ссылка `onClose`. |
| Unit Tests | 97/100 | Покрыты ленивая инициализация, DI, `binds`, `slotData`, `onClick`, `onClickSlot` (внешний предок, `""`, `TextNode`) и `onClose`. |
| Project Rules | 98/100 | Ноль `any`, явные возвращаемые типы, двуязычный TSDoc `English / Russian`, нет сокращений. |

## 2. Applied Immediate Fixes

### Фикс 1: `packages/constructor/src/constructors/Menu/Menu.ts:24,61` — P2 (Architecture / Dependencies)
- **Причина**: Оркестратор не читает токен-свойства (`barsAdaptive`), но был типизирован как `MenuProps` вместо базового дизайн-независимого контракта `MenuPropsBasic`.
- **Изменение**:
```diff
-import type { MenuProps } from './props'
+import type { MenuPropsBasic } from './props'
...
-  MenuProps,
+  MenuPropsBasic,
```
- **Результат тестов**: `Menu.unit.test.ts` (5/5), `Menu.test.ts` (3/3), `Menu.ssr.test.ts` (2/2) — зелёные.

### Фикс 2: `packages/constructor/src/constructors/Menu/Menu.ts:170,242-250` — P2 (Performance / API Hygiene)
- **Причина**: В `get binds()` при каждом обращении создавалась новая стрелочная функция `onClose: () => this.i('window').expose.toClose()`, а каждый вызов `expose` заново аллоцировал прокси-объект через `ComponentIncludeAbstract.toExpose()`.
- **Изменение**:
```diff
-      onClose: () => this.i('window').expose.toClose(),
+      onClose: this.onClose,
...
+  /**
+   * Close window handler.
+   *
+   * Обработчик закрытия окна.
+   * @returns promise resolving when window finishes closing / промис, разрешающийся после закрытия окна
+   */
+  readonly onClose = (): Promise<void> | undefined => {
+    return this.i('window').getElement()?.toClose()
+  }
```
- **Результат тестов**: Проверена стабильность ссылки `menu.binds.onClose === menu.binds.onClose` и возврат `undefined` до монтирования `window`.

### Фикс 3: `packages/constructor/src/constructors/Menu/Menu.ts:228-239` — P1 (Bug / Edge Case)
- **Причина**: `element.closest('*[data-value]')` поднимался по всему дереву до `document.documentElement`. Клик по пустой области слота `contextTop`/`contextBottom` внутри обёртки с внешним `[data-value]` ошибочно порождал `clickSlot` с чужим значением. Кроме того, `item.dataset.value` не защищал от не-`HTMLElement` узлов.
- **Изменение**:
```diff
   readonly onClickSlot = (event: Event): void => {
-    const element = event.target as HTMLElement | null
-    const item = element?.closest?.<HTMLElement>('*[data-value]')
+    const element = event.target as Element | null
+    const currentTarget = event.currentTarget as Node | null
+    const item = element?.closest?.<HTMLElement>('[data-value]')
 
     if (
       item
+      && (!currentTarget || currentTarget.contains(item))
       && !element?.closest?.(`.${this.naming.getSubClass('list')}`)
     ) {
-      this.emits?.('clickSlot', item.dataset.value)
+      this.emits?.('clickSlot', item.dataset?.value ?? item.getAttribute('data-value') ?? undefined)
     }
   }
```
- **Результат тестов**: Добавлены проверки в `Menu.unit.test.ts` на игнорирование внешнего `[data-value]`, сохранение пустой строки `""` и безопасную обработку `Text` узла — 5/5 passed.

## 3. Detailed Findings & Bugs

1. ✅ **P1 — Утечка `closest('[data-value]')` за границу обёртки слотов (`Menu.ts:228-239`)**:
   - *Воспроизведение*: `<div data-value="outer"><Menu>...</Menu></div>` -> клик по пустой области внутри `contextTop` -> `element.closest('*[data-value]')` находил `outer` -> эмитилось `clickSlot('outer')` вместо отсутствия события.
   - *Статус*: Исправлено проверкой `currentTarget.contains(item)` и безопасным чтением `item.dataset?.value ?? item.getAttribute('data-value') ?? undefined`.
2. ✅ **P2 — Пересоздание прокси `window.expose` и функции `onClose` в `get binds()` (`Menu.ts:170`)**:
   - *Статус*: Исправлено вынесением стабильного метода `readonly onClose` с прямым вызовом `this.i('window').getElement()?.toClose()`.
3. ✅ **P2 — Связка оркестратора с `MenuProps` вместо `MenuPropsBasic` (`Menu.ts:24,61`)**:
   - *Статус*: Исправлено переходом на `MenuPropsBasic`.
