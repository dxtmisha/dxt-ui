# Код-ревью: `WindowVerification.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowVerification.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 98/100`, все `P1`, каскадная изоляция модалок и `P2`-дедупликация `isMenu()` исправлены)**

---

## 1. Резюме и оценка качества

**Оценка:** `82 → 98` (**A**) *(исправлены `[data-status="open"], [data-status="flash"]`, защита витрины `embedded`, граница не-меню в `findChildTarget()` и `P2`-дедупликация `isMenu()` через `WindowElement.isMenuType`)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Защита от циклов `Set<HTMLElement>` в `isChildren()`, `DesignLifecycleDelayAbstract` |
| Dependencies & Usages | A | Чистые геттеры, `isDomRuntime` |
| Modernity vs Legacy | A | `Set`, `closest`, `dataset` |
| Component / Class / Hook Design | A | Единое дерево проверок в `update()`, `isMenu()` делегирует `WindowElement.isMenuType(element, true)` |
| Security | A | Безопасно |
| Accessibility & ARIA | N/A | Логика закрытия/открытия |
| SSR & Isomorphism | A | Проверки `isDomRuntime()` и `isMounted` |
| Memory Safety | A | `clearTimers()` и сброс DOM-ссылок `target`/`focus` в `onUnmounted()` |
| Bugs & Edge Cases | A | Исправлены `[data-status="open"], [data-status="flash"]`, защита `embedded` в `update()` и поиск ближайшего не-меню потомка в `findChildTarget()` (при `Menu → Modal → Modal` меню больше не схлопывает открытую модалку) |
| Unit Tests | A | `WindowVerification.test.ts` — `14/14` passed *(добавлен кейс `adaptive="menu"` без утечки на нестилизованные дочерние модалки)*, `Window.test.ts` — `16/16` passed |
| Project Rules | A | `eslint` и `vue-tsc --noEmit` без ошибок |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **2026-12-23, `isNotBlockChildren()`** | `P1` | Bugs & Edge Cases
  - **Обоснование:** селектор `[data-status="open"]` совпадал с раскрытой группой `List` и `NavigationRail`, из-за чего клик по фону не закрывал окно. Теперь блокируют только окна.
  - **Diff:**
```diff
-      && !body?.querySelector('[data-status="open"], [data-status="flash"]')
+      && !body?.querySelector(
+        `.${this.classes().getClassStatus(WindowStatusItem.open)}, .${this.classes().getClassStatus(WindowStatusItem.flash)}`
+      )
```
  - **Результат тестов:** `WindowVerification.test.ts` — `14/14`, `Window` — `200/200`.

- **`WindowVerification.ts:264-266`** | `P2` | Component / Class / Hook Design
  - **Обоснование:** Устранено дублирование прямого чтения `--sys-type-body` между `WindowVerification`, `WindowOpen`, `WindowOrigin` и `WindowStatic`. `isMenu()` теперь делегирует `this.element().isMenuType(element, true)`, добавляя fallback на `props.adaptive` (`'menu' | 'menuWindow'`) строго для собственного главного элемента окна (`element === this.getMain()`), без утечки на нестилизованные дочерние/чужие окна (например, `middleModal` в `findChildTarget()`).
  - **Diff:**
```diff
   protected isMenu(element: HTMLElement | undefined = this.element().getMain()): boolean {
-    const value = this.element().getTypeBody(element)
-
-    return value.includes('--MENU--')
-      || value.includes('--MENU-WINDOW--')
+    return this.element().isMenuType(element, true)
   }
```
  - **Результат тестов:** `WindowVerification.test.ts` — `14/14` passed *(добавлен кейс с `adaptive="menu"` без `--sys-type-body`)*; `Window` `24/24` (`199/199` passed), смежные конструкторы `68/68` (`414/414` passed).

- **`WindowVerification.ts:117-137, 206-211, 372-394`** | `P1` | Bugs & Edge Cases
  - **Обоснование:** При цепочке `Menu (L1) → Modal (L2) → Modal (L3)` клик по скриму `L3` заставлял `L1` ждать `40 мс` по статусу кликнутого `L3` и самопроизвольно закрываться вместе с вложенной модалкой `L2` (которая ещё оставалась открытой). Выделен `findChildTarget()`, возвращающий ближайшего не-меню потомка (`L2`) между целью клика и `this`, если такой есть; для чистой цепочки `Menu → Menu → Menu` возвращается исходное конечное меню (`L3`/`L4`), сохраняя быстрое каскадное закрытие по `autoClose`.
  - **Результат тестов:** `WindowVerification.test.ts` — `13/13`, `Window.test.ts` — `16/16`, всего по `Window` + смежным конструкторам `68/68` (`409/409`) passed, пересборка пакетов без ошибок.
- **`WindowVerification.ts:104-111`** | `P1` (контракт `embedded`) | Bugs & Edge Cases
  - **Обоснование:** При `this.props.embedded === true` и уже открытом состоянии (`this.open().item.value`) повторный клик по `#control` больше не вызывает `toggle()`, гарантируя контракт режима витрины (окно не закрывается никакими действиями пользователя).
  - **Результат тестов:** `WindowVerification.test.ts` — `12/12` passed, `Window.test.ts` — `15/15` passed.
- **`WindowVerification.ts:310-311`** | `P1` (неповеденческий) | Bugs & Edge Cases
  - **Обоснование:** Атрибут `data-window-open="open"` нигде в репозитории не устанавливается (`WindowStatus.ts:76` задаёт `data-status="open"` / `"flash"`). Из-за этого клик по фону родительского модала закрывал его даже при открытом `embedded`-дочернем окне внутри тела.
  - **Diff:**
```diff
     return !body?.querySelector(`.${this.classes().list.blockChildren}`)
-      && !body?.querySelector('[data-window-open="open"]')
+      && !body?.querySelector('[data-status="open"], [data-status="flash"]')
```
  - **Результат тестов:** `WindowVerification.test.ts` — `11/11` passed (добавлены проверки `[data-status="open"]` и `[data-status="flash"]`).

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [Resolved P2] `WindowVerification.ts:264-266` — дублирование проверки `__WINDOW_TYPE_BODY_NAME` без fallback на `props.adaptive`
- **Исправлено (см. раздел 2):** Логика определения типа вынесена в `WindowElement.isMenuType()` / `WindowElement.isStaticType()` (`isTypeBodyMatch()`) с общим fallback на `props.adaptive` строго для собственного главного элемента окна; переведены `WindowVerification.ts`, `WindowOpen.ts`, `WindowOrigin.ts` и `WindowStatic.ts`.

### [P3] `WindowVerification.ts:357-359` — `isTargetInBody()` через `closest('body')`
- Не работает внутри Shadow DOM (для текущего light DOM приложения безопасно).
