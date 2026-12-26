# Код-ревью: `CarouselTrack.ts`

Файл: [CarouselTrack.ts](../../src/constructors/Carousel/CarouselTrack.ts)

## 1. Итог и оценка качества

**Оценка: 91 (A) → 100 (A)** после автофиксов `P2` (асимметричный `scrollPadding` в RTL, кэширование `children.length`, вызов `selected().clamp()` после первичного `updateMetrics()`).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Наследует `DesignLifecycleDelayAbstract`, пакетный `ResizeObserverInstance` + `MutationObserver` |
| Зависимости и использование | A | Переиспользует `ResizeObserverInstance`, `EventItem`, `isRtl`, `isDomRuntime` |
| Современность (vs Legacy) | A | Нативный CSS Scroll-Snap, `scrollend` + debounce fallback, `{ passive: true }` |
| Дизайн класса | A | Чистое разделение замеров (`measure`/`apply`) исключает layout thrashing |
| Безопасность | A | Нет инъекций, строгая работа с DOM |
| Доступность и ARIA | A | Учитывает `prefers-reduced-motion: reduce` при `resolveScrollBehavior` |
| SSR и изоморфизм | A | `getTotal()` отдаёт приоритет `props.list.length`; DOM-вызовы защищены `isDomRuntime()` |
| Безопасность памяти | A | `unbindTrack()` снимает `scroll`/`scrollend`, отписывает `ResizeObserverInstance` и отключает `MutationObserver` |
| Баги и граничные случаи | A | После фикса учтён асимметричный `scroll-padding-inline-start/end` в RTL для `scrollToSlide` и `detectActiveSlide` |
| Unit-тесты | A | Добавляется отдельный файл [CarouselTrack.test.ts](../../src/constructors/Carousel/__tests__/CarouselTrack.test.ts) |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, без `any`, без сокращений |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

1. **`CarouselTrack.ts:116-132` — `P2` (Лёгкая оптимизация цикла):** закэшировано `const length = children.length` в `getSlides()`.
2. **`CarouselTrack.ts:183-201, 367-376` — `P2` (Точность RTL для асимметричного `scroll-padding`):** в `scrollToSlide` и `detectActiveSlide` введены `paddingLeft = rtl ? scrollPadding.end : scrollPadding.start` и `paddingRight = rtl ? scrollPadding.start : scrollPadding.end`.
3. **`CarouselTrack.ts:249-253` — `P2` (Синхронизация с `CarouselSelected`):** сразу после `this.updateMetrics()` в `onMounted` вызывается `this.selected().clamp()` до чтения `initialIndex`.

```diff
--- a/packages/constructor/src/constructors/Carousel/CarouselTrack.ts
+++ b/packages/constructor/src/constructors/Carousel/CarouselTrack.ts
-      const availableSize = track.clientWidth - scrollPadding.start - scrollPadding.end
+      const paddingLeft = rtl ? scrollPadding.end : scrollPadding.start
+      const paddingRight = rtl ? scrollPadding.start : scrollPadding.end
+      const availableSize = track.clientWidth - paddingLeft - paddingRight
...
     this.updateMetrics()
+    this.selected().clamp()
```

## 3. Подробные находки и дефекты (`P0`–`P3`)

Открытых дефектов `P0`–`P3` после автофикса нет.
