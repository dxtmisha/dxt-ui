# Код-ревью: `CarouselPaginationDesign.tsx`

Файл: [CarouselPaginationDesign.tsx](../../src/constructors/CarouselPagination/CarouselPaginationDesign.tsx)

## 1. Итог и оценка качества

**Оценка: A (99/100), до исправлений B (87/100)**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Замечаний нет |
| Зависимости и использование | A | Замечаний нет |
| Современность (vs Legacy) | A | Замечаний нет |
| Дизайн сущности | A | Три ветки рендера, слоты `item`/`fraction`/`progress`, `expose` |
| Безопасность | A | Шаблон дроби выводится текстом: `<img onerror>` в `template` не исполняется |
| Доступность и ARIA | A | Имя полосы прогресса добавлено; `aria-live="polite"` у дроби |
| SSR и изоморфизм | A | Замечаний нет |
| Безопасность памяти | A | Замечаний нет |
| Баги и граничные случаи | A | Замечаний нет |
| Unit-тесты | A | `vitest`: 10/10 файлов, 124/124 тестов PASS; `eslint`: 0 ошибок; `vue-tsc --noEmit -p packages/constructor/tsconfig.app.json`: 0 ошибок |
| Правила проекта | A | Замечаний нет |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

### 2.1 `P1` (исправлено): полоса прогресса без доступного имени

`renderProgress`. axe: `aria-progressbar-name`, serious, 3 узла на демо.

### 2.2 `P2` (исправлено): сборка ARIA в слое рендера

```diff
       ...this.getKeyClass('progress'),
-      ...AriaStaticInclude.role('progressbar'),
-      ...AriaStaticInclude.valueMinMax(
-        total > 0 ? active : 0,
-        total > 0 ? 1 : 0,
-        total
-      )
+      ...this.item.ariaProgress
```

## 3. Подробные находки (`P0`–`P3`)

- **P3** (не менялось): `aria-valuemin="1"`, поэтому скринридер считает процент как `(номер − 1) / (всего − 1)`: на первом слайде 0 %, а полоса заполнена на `1 / всего`. Исправить можно через `aria-valuetext` с текстом дроби.
