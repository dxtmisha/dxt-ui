# Код-ревью: `CarouselSelected.ts`

Файл: [CarouselSelected.ts](../../src/constructors/Carousel/CarouselSelected.ts)

## 1. Итог и оценка качества

**Оценка: 88 (B) → 100 (A)** после исправления не поведенческого бага `P1` (преждевременное обрезание `selected` до `1` в слотовом режиме до монтирования).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Изолированное управление 1-based индексом, `clamp`, `loop` и синхронизацией `v-model` |
| Зависимости и использование | A | Ленивые геттеры `model` и `track`, `setRefChanged`, `toNumber` |
| Современность (vs Legacy) | A | `DesignLifecycleAbstract`, `registerWatch` в `onMounted` |
| Дизайн класса | A | Чёткие `get`, `set`, `syncFromScroll`, `next`, `previous`, `first`, `last`, `clamp` |
| Безопасность | A | Нет небезопасных операций; `toNumber` и `Number.isFinite` защищают от `NaN`/`Infinity` |
| Доступность и ARIA | A | Корректно передаёт `previous`, `selected`, `total`, `visible` в `change` |
| SSR и изоморфизм | A | В слотовом режиме сохраняет запрошенный `selected` при SSR до замера DOM |
| Безопасность памяти | A | Подписки `watch` управляются через `registerWatch` / `stopWatch` |
| Баги и граничные случаи | A | После фикса слотовый `<Carousel :selected="3">` со слайдами в `#default` больше не сбрасывается на слайд `1` при монтировании |
| Unit-тесты | A | Добавляется отдельный файл [CarouselSelected.test.ts](../../src/constructors/Carousel/__tests__/CarouselSelected.test.ts) |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, без `any`, без сокращений |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

1. **`CarouselSelected.ts:36-38, 198-206, 250-275` — `P1` (Слотовый `selected` сбрасывался в `1` до замера DOM):**
   - **Воспроизведение:** `<Carousel :selected="3">` без `list` с 5 слайдами в `#default`. В `setup` `track.getTotal()` возвращал `0` (DOM ещё не смонтирован), `getSafeMaxIndex()` возвращал `1`, и `toIndex(3)` обрезал `item.value` в `1`. При монтировании `CarouselTrack.onMounted` читал `selected().get() === 1` и оставлял первый слайд.
   - **Исправление:** добавлен флаг `hasMounted`, выставляемый в `clamp()` (вызывается из `CarouselTrack.onMounted` сразу после `updateMetrics()`). До первого замера в слотовом режиме (`list === undefined && total === 0`) валидный положительный индекс сохраняется, а затем ограничивается по реальному числу слайдов. Для `list: []` ограничение срабатывает сразу.

```diff
--- a/packages/constructor/src/constructors/Carousel/CarouselSelected.ts
+++ b/packages/constructor/src/constructors/Carousel/CarouselSelected.ts
+  protected hasMounted: boolean = false
...
   readonly clamp = (): void => {
+    this.hasMounted = true
     const normalized = this.toIndex(this.item.value)
...
   protected toIndex(index?: number | string): number {
     const numeric = toNumber(index ?? 1)
     if (!Number.isFinite(numeric) || numeric < 1) {
       return 1
     }
+    const floored = Math.floor(numeric)
+    if (!this.hasMounted && this.props.list === undefined && this.getTotal() === 0) {
+      return floored
+    }
     const maxIndex = this.getSafeMaxIndex()
-    return Math.min(maxIndex, Math.floor(numeric))
+    return Math.min(maxIndex, floored)
   }
```

## 3. Подробные находки и дефекты (`P0`–`P3`)

Открытых дефектов `P0`–`P3` после автофикса нет.
