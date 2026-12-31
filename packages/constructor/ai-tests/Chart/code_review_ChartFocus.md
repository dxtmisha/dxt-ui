# Код-ревью: `ChartFocus.ts`

## 1. Итог и оценка

**Оценка: A (88 → 100)**. Файл: [ChartFocus.ts](../../src/constructors/Chart/ChartFocus.ts). Дата: 2026-12-31.

| Категория | Оценка |
| --- | :---: |
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | A |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

## 2. Применённые исправления

### P2, производительность: `getFocusIndex` искал точку перебором всех данных серии

Поиск ближайшей точки уже был двоичным, а подготовка групповой подсказки для каждой серии по-прежнему шла по всем точкам.

```diff
-const matchedIndex = entry.coordinates.findIndex(
-  point => !point.isNull && (isAxisX ? point.valueX === active.x : point.valueY === active.y)
-)
+for (let position = this.findPosition(entry.coordinates, order, value); position < order.length; position++) {
+  // первая непустая точка с тем же значением по оси категорий
+}
```

### P2, правила проекта: порядок членов класса

`sortedSeries` (`computed`) стоял перед конструктором; публичные и защищённые методы шли не по принятому порядку. Переставлены без изменения кода.

### P2, дублирование в обработке клавиатуры

Отбор непустых точек повторялся три раза, ветки `ArrowDown` и `ArrowUp` различались только знаком. Добавлен `getValidIndices`, ветки объединены (строка 333).

Проверки: ESLint и `vue-tsc` без ошибок, тесты графиков 143 / 143.

## 3. Находки, исправленные по решению разработчика

- **P2, фокус с клавиатуры не следовал за данными и размером.** `keyboardFocus` хранит только `name` и `index`, координаты берутся из текущих данных (`resolveFocusFromKeyboard`). Если точки больше нет или она стала пустой, фокус снимается.
- **P3, первое нажатие `ArrowDown` выбирало вторую серию.** Без активной точки `ArrowDown` входит с первой серии, `ArrowUp` — с последней.
- **P3, перебор в `resolveFocusFromElement`.** Добавлен `indicesByValue`: индекс по значению категории, пересобирается при изменении данных.
- **P3, история в комментарии класса.** Комментарий теперь описывает поведение.

Нерешённых находок `P0`–`P3` нет.
