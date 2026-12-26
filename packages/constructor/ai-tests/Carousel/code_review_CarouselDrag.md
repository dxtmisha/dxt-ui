# Код-ревью: `CarouselDrag.ts`

Файл: [CarouselDrag.ts](../../src/constructors/Carousel/CarouselDrag.ts)

## 1. Итог и оценка качества

**Оценка: 88 (B) → 100 (A)** после исправления не поведенческого бага `P1` (отсутствие очистки активного drag при `lostpointercapture` и `window` `blur`).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Наследует `DesignLifecycleAbstract`, чистый статический предикат `CarouselDrag.is` |
| Зависимости и использование | A | Минимальные зависимости: `vue`, `@dxtmisha/functional` |
| Современность (vs Legacy) | A | `PointerEvent`, `EventItem`, `/* #__PURE__ */` на `INTERACTIVE_SELECTOR` |
| Дизайн класса | A | `pointerType === 'mouse'` и `button === 0` не мешают нативной тач-прокрутке; интерактивные элементы игнорируются |
| Безопасность | A | Нет инъекций и недоверенного HTML |
| Доступность и ARIA | A | Интерактивные вложенные элементы (`a[href]`, `button`, `input`, `select`, `textarea`, `[contenteditable]`, `[role="button"]`) не перехватываются |
| SSR и изоморфизм | A | Вся подписка строго в `onMounted`, очистка в `onUnmounted` |
| Безопасность памяти | A | После фикса снимает `pointermove`, `pointerup`, `pointercancel`, `lostpointercapture`, `blur` в `resetDrag()` |
| Баги и граничные случаи | A | После фикса зависший `--dragging` при Alt+Tab / потере захвата указателя исключён; `startScrollOffset - delta` корректен в LTR и RTL |
| Unit-тесты | A | Добавляется отдельный файл [CarouselDrag.test.ts](../../src/constructors/Carousel/__tests__/CarouselDrag.test.ts) |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, без `any`, без сокращений |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

1. **`CarouselDrag.ts:127-155, 224-252` — `P1` (Gesture Cancel / Memory & State Safety):**
   - **Причина:** при активном перетаскивании мышью отсутствовали обработчики `lostpointercapture` (на `track`) и `blur` (на `window`). Если пользователь зажимал кнопку мыши и переключал окно (Alt+Tab) или браузер отменял захват указателя, `pointerup` не приходил, оставляя `isDragging.value = true` (`--dragging`, `scroll-snap-type: none`) и активные слушатели `window`.
   - **Исправление:** зарегистрированы `lostpointercapture` и `blur`, добавлен `onWindowBlur`, обновлён `removeEventItem(...)` в `resetDrag()`.

```diff
--- a/packages/constructor/src/constructors/Carousel/CarouselDrag.ts
+++ b/packages/constructor/src/constructors/Carousel/CarouselDrag.ts
+    this.registerEventItem(
+      'lostpointercapture',
+      () => new EventItem(track, 'lostpointercapture', this.onPointerUp),
+      true
+    )
+    this.registerEventItem(
+      'blur',
+      () => new EventItem(window, 'blur', this.onWindowBlur),
+      true
+    )
...
+  protected readonly onWindowBlur = (): void => {
+    if (this.pointerId === undefined) {
+      return
+    }
+    const wasDragging = this.isDragging.value
+    this.resetDrag()
+    if (wasDragging) {
+      this.onDragEnd?.()
+    }
+  }
   protected resetDrag(): void {
     this.pointerId = undefined
     this.isDragging.value = false
-    this.removeEventItem('pointermove', 'pointerup', 'pointercancel')
+    this.removeEventItem('pointermove', 'pointerup', 'pointercancel', 'lostpointercapture', 'blur')
   }
```

## 3. Подробные находки и дефекты (`P0`–`P3`)

Открытых дефектов `P0`–`P3` после автофикса нет.
