# Код-ревью: `Slider.ts`

## Итог и оценка качества

**Оценка: A — 100/100** (начальная 96 → после исправлений 100).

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

### `P1` — доступность (общее исправление, разобрано в `code_review_SliderThumb.md`): `Slider.ts:194-199, 207, 218`

Оркестратор создаёт `TextInclude` и передаёт его обоим ползункам через ленивые геттеры (DI по правилу 23 `ai-memory.md`).

```diff
+    text: {
+      item: TextInclude,
+      parameters: () => [
+        this.props
+      ]
+    },
     thumbMax: {
@@
-        () => this.i('value')
+        () => this.i('value'),
+        () => this.i('text')
```

Проверка: `Slider.test.ts`, `SliderDesign.test.ts`.

### `P2` — доступность (`readonly`): `Slider.ts, get aria / get tabindex; SliderDesign.tsx`

Ползунок только для чтения получал `aria-disabled="true"` и `tabindex="-1"`: с клавиатуры не было видно значения, а диктор называл его недоступным.

```diff
+  get aria(): AriaList {
+    return AriaStaticInclude.disabled(this.i('enabled').isDisabled)
+  }
-    return this.i('enabled').isEnabled ? 0 : -1
+    return this.i('enabled').isDisabled ? -1 : 0
```

Проверка: SSR-тест падал до правки; `TC-INT-017`, `TC-IOS-009`.

### `P2` — правила проекта (порядок членов, регресс): `Slider.ts, get aria`

Геттер `aria`, добавленный в прошлой правке, стоял после `styles`, не по алфавиту.

```diff
+  get aria(): AriaList       // перенесён перед classes
```

Проверка: 171 тест, `eslint`, `vue-tsc`.

### `P3` — курсор у `readonly` (по решению разработчика): `Slider.ts, get classes; style.scss`

Значение изменить нельзя, а ползунок и дорожка показывали `cursor: pointer`. Добавлен внутренний класс состояния `--readonly` (не в `properties.json`, генераторы не запускались).

```diff
+      [this.naming.getStatusClass('readonly')]: Boolean(this.props.readonly)
+  @include ui.readonly {
+    @include ui.subclass('select') { cursor: default; }
+    @include ui.subclass('thumb') { cursor: default; }
+  }
```

Проверка: новый тест в `Slider.unit.test.ts`, падал до правки; `TC-INT-017` в трёх движках.


## Подробные находки (`P0`–`P3`)

Находок `P0`–`P3` нет.

### Что проверено

- Добавлена зависимость `touch` (`SliderTouch`), `dragEvent` получает `value`, `event` — `props`.
- Все зависимости создаются только здесь, подчинённые классы получают геттеры; значений по умолчанию с `new` в них нет.
- Ленивость: `thumbMin` создаётся только при `multiple`, `ripple` и `skeleton` только при необходимости (проверяют существующие тесты).
- Модель: строки и диапазоны приводятся к числам, равный диапазон возвращает прежнюю ссылку и не порождает лишних `update:modelValue`.
- SSR: модуль не держит состояние на уровне модуля; есть `Slider.ssr.test.ts`.
- Проверено вместе со всей сущностью: 24 файла тестов, 180 тестов пройдено (`Slider` и `SliderField`), `eslint` без замечаний, `vue-tsc -p tsconfig.app.json` без ошибок.
