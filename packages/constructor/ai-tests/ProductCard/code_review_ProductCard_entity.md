# Код-ревью сущности: `ProductCard`

## 1. Резюме и оценка качества

- **Оценка**: **A (98/100)** после исправлений
- **Назначение**: Собирает `CardMedia`, `Rating`, `Price` и `Actions`; слот есть у каждой секции.
- **Пофайловые отчёты**:
  - [code_review_ProductCard.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ProductCard/code_review_ProductCard.md): `A (99/100)`
  - [code_review_ProductCardSchema.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ProductCard/code_review_ProductCardSchema.md): `A (98/100)`
  - [code_review_SchemaStaticInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ProductCard/code_review_SchemaStaticInclude.md): `A (100/100)`
  - [code_review_ProductCardDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ProductCard/code_review_ProductCardDesign.md): `A (98/100)`

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Соответствует структуре конструкторов. |
| Dependencies & Usages | A | Импорты только внутри слоёв, лишних нет. |
| Modernity vs Legacy | A | Устаревших приёмов не найдено. |
| Component / Class / Hook Design | A | Ответственность разделена. |
| Security | A | `v-html` и `eval` нет. |
| Accessibility & ARIA | A | Отдельных замечаний нет. |
| SSR & Isomorphism | A | Прямых обращений к браузерным API нет. |
| Memory Safety | A | Утечек не найдено. |
| Bugs & Edge Cases | A | Открытых ошибок не найдено. |
| Unit Tests | A | Тесты сущности, включая SSR, проходят. Storybook `play`-тесты не запускались. |
| Project Rules | A | `any` и сокращений нет. |

## 2. Применённые немедленные исправления

- **P1**: Недоступная `stretched`-карточка: прозрачность на всей медиаобласти уводила кнопки на фото под ссылку названия. В `D1ProductCard/properties.json` прозрачность перенесена на содержимое области. Проверено в браузере до и после.

## 3. Детальные замечания и баги (`P0`–`P3`)

- **Исправлено**: общий миксин `ui.visuallyHidden` в `@dxtmisha/styles`.
- **Исправлено**: добавлены `brandHide`, `ratingHide`, `stockHide`.
