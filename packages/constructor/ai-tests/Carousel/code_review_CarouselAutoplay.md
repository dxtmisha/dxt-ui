# Код-ревью: `CarouselAutoplay.ts`

Файл: [CarouselAutoplay.ts](../../src/constructors/Carousel/CarouselAutoplay.ts)

## 1. Итог и оценка качества

**Оценка: 98 (A) → 100 (A)** после добавления защиты `isReducedMotion()` в `onTick`.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Использует `ResumableTimer` и `DesignLifecycleAbstract`, статический предикат `CarouselAutoplay.is` |
| Зависимости и использование | A | Переиспользует `ResumableTimer`, `isDomRuntime` |
| Современность (vs Legacy) | A | Учитывает `document.hidden` (`visibilitychange`) и `prefers-reduced-motion: reduce` |
| Дизайн класса | A | Полный набор: `play`, `pause`, `toggle`, `onMouseenter`, `onMouseleave`, `onFocusin`, `onFocusout`, `onInteraction` |
| Безопасность | A | Нет небезопасных операций |
| Доступность и ARIA | A | Пауза при наведении, фокусе и `prefers-reduced-motion`; `onFocusout` проверяет `currentTarget.contains(relatedTarget)` |
| SSR и изоморфизм | A | `visibilitychange` и `matchMedia` защищены `isDomRuntime()` и выполняются только в `onMounted`/`onUnmounted` |
| Безопасность памяти | A | `clearTimer()` и `document.removeEventListener('visibilitychange', ...)` вызываются в `onUnmounted` |
| Баги и граничные случаи | A | Обрабатывает `autoplay: 0`, отрицательные числа, `NaN`/`Infinity`, `direction: 'previous'` без `loop` |
| Unit-тесты | A | Добавляется отдельный файл [CarouselAutoplay.test.ts](../../src/constructors/Carousel/__tests__/CarouselAutoplay.test.ts) |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, без `any`, без сокращений |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

1. **`CarouselAutoplay.ts:355-359` — `P2` (Защита `onTick` от переключения `prefers-reduced-motion`):** добавлена проверка `this.isReducedMotion()` в `onTick`, чтобы таймер не переключал слайды, если пользователь включил уменьшенное движение во время работы карусели.

```diff
--- a/packages/constructor/src/constructors/Carousel/CarouselAutoplay.ts
+++ b/packages/constructor/src/constructors/Carousel/CarouselAutoplay.ts
   protected readonly onTick = (): void => {
     this.timer = undefined
-    if (!this.isPlaying.value || this.isUserPaused.value || this.isSuspended()) {
+    if (!this.isPlaying.value || this.isUserPaused.value || this.isSuspended() || this.isReducedMotion()) {
       return
     }
```

## 3. Подробные находки и дефекты (`P0`–`P3`)

Открытых дефектов `P0`–`P3` нет.
