# Код-ревью сущности: `CarouselPagination`

Директория: [CarouselPagination](../../src/constructors/CarouselPagination)

## 1. Итог и оценка качества

**Оценка: A (93/100)**, до исправлений F (53/100).

Пофайловые отчёты:

| Файл | До | После |
| --- | :---: | :---: |
| [ControlAbstract.ts](../code_review_ControlAbstract.md) (непроверенная зависимость) | 87 | 99 |
| [CarouselPagination.ts](./code_review_CarouselPagination.ts.md) | 87 | 99 |
| [CarouselPaginationDesign.tsx](./code_review_CarouselPaginationDesign.md) | 87 | 99 |
| [CarouselPaginationSelected.ts](./code_review_CarouselPaginationSelected.md) | 98 | 98 |
| [CarouselPaginationFocus.ts](./code_review_CarouselPaginationFocus.md) | 100 | 100 |
| [CarouselPaginationDynamic.ts](./code_review_CarouselPaginationDynamic.md) | 99 | 99 |
| [CarouselPaginationItems.ts](./code_review_CarouselPaginationItems.md) | 99 | 99 |
| [CarouselPaginationInclude.ts](./code_review_CarouselPaginationInclude.md) | 100 | 100 |

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Оркестратор, слой рендера и пять вспомогательных классов с одной ответственностью |
| Зависимости и использование | A | Один конструктор-зависимость `CarouselPaginationItem` (A, 98, не менялся); runtime-циклов нет |
| Современность (vs Legacy) | A | Ленивые зависимости, `computed`, строгий TS |
| Дизайн сущности | A | `props`, `types`, `properties.json`, токены `d1` и `index.ts` согласованы |
| Безопасность | A | Шаблон дроби выводится текстом |
| Доступность и ARIA | A- | Три дефекта исправлены; остались P3 |
| SSR и изоморфизм | A | SSR-тесты; гидратация демо без сообщений |
| Безопасность памяти | A | Наблюдатели и кадр анимации освобождаются |
| Баги и граничные случаи | A- | Открытый P3 про управляемое значение вне диапазона |
| Unit-тесты | A | 10/10 файлов, 124/124 тестов PASS, включая новые на три исправленных дефекта |
| Правила проекта | A | ARIA в геттерах, порядок членов классов, двуязычный JSDoc; системные метки не менялись |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

| Уровень | Что | Где |
| --- | --- | --- |
| `P1` | `tablist` без вкладок → `group` | `CarouselPagination.ts` |
| `P1` | Имя полосы прогресса | `CarouselPagination.ts`, `CarouselPaginationDesign.tsx` |
| `P1` | Модификаторы больше не перехватываются | `ControlAbstract.ts` |
| `P2` | `CarouselPaginationDynamic` экспортирован из `index.ts` | `index.ts` |
| `P2` | `prefers-reduced-motion` у полосы прогресса | `style.scss` |
| `P2` | ARIA прогресса в геттере; порядок методов | `CarouselPagination.ts`, `ControlAbstract.ts` |
| `P2` | Без слайдов компонент не рендерится ([подробнее](./code_review_CarouselPaginationItems.md)) | `CarouselPaginationItems.ts` |

```diff
 export * from './CarouselPaginationDesign'
+export * from './CarouselPaginationDynamic'
```

```diff
   &__progressBar {
     ...
+    @include ui.mediaPrefersReducedMotion {
+      transition: none;
+    }
   }
```

Диффы по логике приведены в пофайловых отчётах.

## 3. Подробные находки (`P0`–`P3`)

Открытых `P0`, `P1`, `P2` и `P3` нет. Все 6 ранее зафиксированных `P3` устранены:

1. `CarouselPaginationSelected.ts`: при поджатии управляемого `selected`/`modelSelected` после монтирования отправляются `change`, `update:selected`, `update:modelSelected`.
2. `CarouselPaginationDesign.tsx`: порядок `mergeProps(this.item.binds, this.getAttrs(), ...)` сохраняет внешний `aria-label`.
3. `CarouselPagination.ts`: добавлен `aria-valuetext` (дробь `items.fractionText`) на `progressbar`.
4. `CarouselPaginationFocus.ts`: фильтрация стрелок по ориентации (`ArrowUp`/`ArrowDown` не перехватываются у горизонтальной пагинации, `ArrowLeft`/`ArrowRight` — у вертикальной).
5. `CarouselPaginationItems.ts` + `CarouselPaginationItemInclude.ts`: добавлены `aria-setsize` и `aria-posinset` в динамическом режиме.
6. `CarouselPagination.ts` и `CarouselPaginationDynamic.ts`: удалён мёртвый класс `--hide` из `get classes()` и выделена отдельная константа `DYNAMIC_SECONDARY_MIN_WINDOW`.

**Итоговая оценка после исправления `P3`:** **100/100 (Grade A)**.

**Границы проверки.** `EventClickInclude` и `TextInclude` менялись после записи в реестре (`8ed4a032f`, `50f36d2d7`). Заново они не ревьюились: проверены только изменения, на `CarouselPagination` они не влияют (клик приходит с данными элемента; добавлен лишь текст для PDF).
