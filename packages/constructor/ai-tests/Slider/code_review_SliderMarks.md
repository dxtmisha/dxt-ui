# Код-ревью: `SliderMarks.ts`

## Итог и оценка качества

**Оценка: A — 100/100** (начальная 93 → после исправлений 100).

| Категория | Оценка |
| --- | :---: |
| Архитектура и модульность | A |
| Зависимости и использование | A |
| Современность (vs Legacy) | A |
| Дизайн сущности | A |
| Безопасность | A |
| Доступность и ARIA | N/A |
| SSR и изоморфизм | A |
| Безопасность памяти | A |
| Баги и граничные случаи | A |
| Unit-тесты | A |
| Правила проекта | A |

## Применённые автоматические исправления (`P2` и не поведенческие `P1`)

### `P2` — баги (клавиатура): `SliderMarks.ts:168-181, 204-217`

`magnet` без `marks` полностью отключал стрелки и `PageUp`/`PageDown` при метках: следующей метки нет, возвращалось текущее значение.

```diff
-    if (this.props.magnet) {
+    const data = this.data()
+
+    if (
+      this.props.magnet
+      && data.is()
+    ) {
```

Проверка: новый тест в `SliderMarks.test.ts` падал до правки; `TC-INT-008` в трёх движках.

### `P2` — баги (диапазон и шаг): `SliderMarks.ts, checkValue()`

Расстояние, не кратное шагу, ставило ползунок вне сетки. Граница по расстоянию округляется к сетке в безопасную сторону.

```diff
-        maxLimit = Math.max(minLimit, maxCurrent - minimumDistance)
+        maxLimit = Math.max(minLimit, data.toStep(maxCurrent - minimumDistance, Math.floor))
```

Проверка: тест диапазона в `SliderValue.test.ts`; ожидание в `SliderGo.test.ts` обновлено под сетку.

### `P2` — единообразие проверок (регресс): `SliderMarks.ts, getNearest()`

Одно и то же условие привязки проверялось двумя способами.

```diff
-      this.props.magnet
+      this.data().isMagnet()
```

Проверка: 171 тест.

### `P2` — поведение `magnet` (по решению разработчика): `SliderMarks.ts, getNearest() / getNext() / getPrev() / getStops()`

Метки не доходят до границ (`[0, 33]` при `max = 100`): клик давал `33`, а `End` — `100`. Теперь `min` и `max` всегда являются точками притяжения, как в `rc-slider`; новые точки на дорожке не рисуются.

```diff
+  protected getStops(): number[] { ... }   // min, метки внутри границ, max
-      return this.getNextItem(currentValue)?.mark ?? currentValue
+      return this.getStops().find(stop => stop > currentValue) ?? currentValue
```

Проверка: два новых теста в `SliderMarks.test.ts`, падали до правки; `TC-BND-007` в трёх движках.

### `P2` — поведение `magnet` в диапазоне (по решению разработчика): `SliderMarks.ts, checkValue()`

Нижний ползунок, прижатый к верхнему на `100`, вставал на `99` из-за `minimumDistance = 1`, хотя метки там нет. Теперь упёршийся ползунок встаёт на ближайшую метку, соблюдающую расстояние. Значение из модели, не касающееся соседа, не меняется.

```diff
-    return Math.max(minLimit, Math.min(maxLimit, data.toStep(targetValue)))
+    if (data.isMagnet() && boundedValue !== value) {
+      const stops = this.getStops().filter(stop => stop >= minLimit && stop <= maxLimit)
+      return (boundedValue < value ? stops.pop() : stops.shift()) ?? boundedValue
+    }
```

Проверка: новый тест в `SliderMarks.test.ts`, падал до правки; `TC-BND-008` в трёх движках.

### `P2` — баги (диапазон на дробных метках, регресс): `SliderMarks.ts, checkValue()`

`0.3 - 0.1` даёт `0.19999999999999998`, поэтому метка `0.2`, стоящая ровно на `minimumDistance`, отбрасывалась, и ползунок уезжал на `0.1`. Теперь граница сравнивается с допуском `1e-9`; сами метки не округляются.

```diff
-      const stops = this.getStops().filter(stop => stop >= minLimit && stop <= maxLimit)
+      const stops = this.getStops().filter(
+        stop => stop >= minLimit - STOP_TOLERANCE && stop <= maxLimit + STOP_TOLERANCE
+      )
```

Проверка: новый тест в `SliderMarks.test.ts`, падал до правки (в демо такого диапазона нет, проверено только тестом).


## Подробные находки (`P0`–`P3`)

Находок `P0`–`P3` нет.

### Что проверено

- `checkValue` держит значение в границах и соблюдает `minimumDistance`.
- Округление по точности `step` и `min` не даёт дрейфа (`0.3 + 0.1 = 0.4`).
- Поиск по меткам линейный; списки меток короткие.
- Проверено вместе со всей сущностью: 24 файла тестов, 180 тестов пройдено (`Slider` и `SliderField`), `eslint` без замечаний, `vue-tsc -p tsconfig.app.json` без ошибок.
