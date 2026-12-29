# Код-ревью: `ProductCardSchema.ts`

## 1. Резюме и оценка качества

- **Оценка**: **A (92/100) -> A (98/100)**
- **Файл**: [ProductCardSchema.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ProductCard/ProductCardSchema.ts)
- **Назначение**: Микроразметка schema.org: Product, Offer, AggregateRating.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Соответствует структуре конструкторов. |
| Dependencies & Usages | A | Импорты только внутри слоёв, лишних нет. |
| Modernity vs Legacy | A | Устаревших приёмов не найдено. |
| Component / Class / Hook Design | A | Ответственность разделена. |
| Security | A | Значения идут атрибутами через `h()`, сырого HTML нет. |
| Accessibility & ARIA | N/A | Скрытый блок только с метаданными. |
| SSR & Isomorphism | A | Прямых обращений к браузерным API нет. |
| Memory Safety | A | Утечек не найдено. |
| Bugs & Edge Cases | A | Открытых ошибок не найдено. |
| Unit Tests | B | Покрыт тестами карточки и `SchemaStaticInclude.test.ts`. Валидатором Google не проверялся. |
| Project Rules | A | `any` и сокращений нет. |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

- **P2, TSDoc**: Комментарии стояли над чужими методами или отсутствовали, расставил по своим местам.
- **P2, Порядок методов**: Методы переставлены по правилу проекта: геттеры, `is`, `has`, `get…`, остальные; внутри групп по алфавиту. Код методов не менялся.

Проверка после исправлений: `vitest` 9088/9088, `eslint` без замечаний, сборки `constructor` и `d1` проходят.

## 3. Детальные замечания и баги (`P0`–`P3`)

- **Исправлено**: рейтинг и цена берутся и из `ratingAttrs` / `priceAttrs`.
- **Исправлено**: для карточки только с каруселью берётся картинка первого слайда.
