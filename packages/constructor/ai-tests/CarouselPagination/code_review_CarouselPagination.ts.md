# Код-ревью: `CarouselPagination.ts`

Файл: [CarouselPagination.ts](../../src/constructors/CarouselPagination/CarouselPagination.ts)

## 1. Итог и оценка качества

**Оценка: A (99/100), до исправлений B (87/100)**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Замечаний нет |
| Зависимости и использование | A | Зависимости создаются лениво в `constructorItems`; `canCreate` перепроверяется, поэтому `count` 0 → N работает |
| Современность (vs Legacy) | A | Замечаний нет |
| Дизайн сущности | A | Оркестратор: ARIA, классы, стили, клик; расчёты в вспомогательных классах |
| Безопасность | A | Замечаний нет |
| Доступность и ARIA | A | После правки `tablist` только там, где есть вкладки |
| SSR и изоморфизм | A | Замечаний нет |
| Безопасность памяти | A | Замечаний нет |
| Баги и граничные случаи | A | Замечаний нет |
| Unit-тесты | A | `vitest`: 10/10 файлов, 124/124 тестов PASS; `eslint`: 0 ошибок; `vue-tsc --noEmit -p packages/constructor/tsconfig.app.json`: 0 ошибок |
| Правила проекта | A | Замечаний нет |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

### 2.1 `P1` (исправлено): `tablist` без вкладок

`get aria()`. Для `fraction`, `progressbar` и пагинации без слайдов корень объявлялся `role="tablist"` с `aria-orientation`, но ни одной вкладки не содержал. axe: `aria-required-children`, critical, 8 узлов на демо.

Воспроизведение: `<CarouselPagination type="fraction" :count="5"/>` → `get aria()` → `role="tablist"` при нуле дочерних `tab`.

```diff
+    const label = AriaStaticInclude.label(this.i('text').pagination)
+
+    if (!CarouselPaginationItems.isItems(this.props)) {
+      return { ...AriaStaticInclude.role('group'), ...label }
+    }
```

Меняется DOM-семантика этих трёх случаев: `group` вместо `tablist`, без `aria-orientation`. SSR-тест, ожидавший `aria-orientation` у `fraction`, обновлён.

### 2.2 `P2` (исправлено): ARIA полосы прогресса вынесена в `get ariaProgress()`

Правило 15 из `ai-memory.md`: наборы ARIA-атрибутов собираются в геттерах логического класса. Туда же добавлено имя полосы прогресса.

## 3. Подробные находки (`P0`–`P3`)

- **P3** (не менялось): переданный атрибут `aria-label` перекрывается внутренним (`mergeProps(this.getAttrs(), this.item.binds)`). Своё имя задаётся пропом `textPagination`.
- **P3** (не менялось): класс `--hide` в `get classes()` никогда не попадает в DOM, потому что скрытый компонент не рендерится.
