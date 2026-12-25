# Код-ревью: `SliderDragEvent.ts`

## Итог и оценка качества

**Оценка: A — 99/100** (начальная 93 → после исправлений 99).

| Категория | Оценка |
| --- | :---: |
| Архитектура и модульность | A |
| Зависимости и использование | A |
| Современность (vs Legacy) | A |
| Дизайн сущности | A |
| Безопасность | A |
| Доступность и ARIA | A |
| SSR и изоморфизм | A |
| Безопасность памяти | A |
| Баги и граничные случаи | A |
| Unit-тесты | A |
| Правила проекта | A |

## Применённые автоматические исправления (`P2` и не поведенческие `P1`)

### `P2` — баги (потерянное отпускание мыши): `SliderDragEvent.ts:83-86, 143-147`

Если `mouseup` не доставлен (меню по правой кнопке, системный диалог; в Firefox из Playwright — отпускание за краем окна), ползунок продолжал следовать за курсором без нажатой кнопки. Приём `buttons === 0` уже используется в `CropArea`, `DraggableWrapper`, `SelectableArea`.

```diff
   readonly onPointerMove = (event: MouseEvent | TouchEvent): void => {
+    if (this.isNoButtons(event)) {
+      this.onPointerEnd()
+      return
+    }
+
+  protected isNoButtons(event: MouseEvent | TouchEvent): boolean {
+    return typeof MouseEvent === 'function'
+      && event instanceof MouseEvent
+      && event.buttons === 0
+  }
```

Проверка: новый тест в `SliderDragEvent.test.ts`; в `Slider.test.ts` синтетическому `mousemove` добавлено `buttons: 1` (у настоящего перетаскивания кнопка нажата). Firefox: до правки значение менялось с 0 на 60 после отпускания, после правки не меняется.

### `P2` — баги (события и жест пальцем): `SliderDragEvent.ts, onPointerMove() / onPointerEnd()`

Пока палец тянет ползунок, страница не должна прокручиваться, а `change` — отправляться, если значение вернулось к исходному.

```diff
+    if ('touches' in event && event.cancelable) {
+      event.preventDefault()
+    }
@@
-    this.emitsItem().emit('change')
+    if (!this.value().isEqual(this.startValue)) {
+      this.emitsItem().emit('change')
+    }
```

Проверка: два новых теста в `SliderDragEvent.test.ts`, падали до правки.


## Подробные находки (`P0`–`P3`)

### `P3` — второй палец завершает перетаскивание

- **Где:** `SliderDragEvent.ts, start()`.
- `touchend` слушается на `window` без проверки идентификатора касания: отпускание другого пальца заканчивает перетаскивание и шлёт `change`. Вывод по коду, на устройстве не проверялось.


### Что проверено

- Слушатели снимаются в `stop()` и `onUnmounted`; размонтирование во время перетаскивания не оставляет ошибок (`TC-INT-014`).
- `requestAnimationFrame` объединяет перемещения, последняя координата применяется перед `change`.
- Отмена: `pointercancel`, `touchcancel`, `blur` окна.
- Проверено вместе со всей сущностью: 24 файла тестов, 180 тестов пройдено (`Slider` и `SliderField`), `eslint` без замечаний, `vue-tsc -p tsconfig.app.json` без ошибок.
