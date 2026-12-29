# Код-ревью: `PriceSchema.ts`

## 1. Резюме и оценка качества

- **Оценка**: **A (100/100)**
- **Файл**: [PriceSchema.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Price/PriceSchema.ts)
- **Назначение**: Микроразметка schema.org `Offer` (`price`, `priceCurrency`) для самостоятельного `Price`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Использует `SchemaStaticInclude` и `toNumberOrUndefined`. |
| Dependencies & Usages | A | Не зависит от `ProductCard`. |
| Modernity vs Legacy | A | Чистый TS-класс. |
| Component / Class / Hook Design | A | Статический `is` для `canCreate`. |
| Security | A | Атрибуты через VNode `meta`. |
| Accessibility & ARIA | N/A | Не влияет на доступность. |
| SSR & Isomorphism | A | Браузерных API нет. |
| Memory Safety | A | Без состояния. |
| Bugs & Edge Cases | A | Проверены `0`, отрицательная цена, отсутствие валюты, `isSkeleton`. |
| Unit Tests | A | Покрыт `Price.test.ts` и `Price.ssr.test.ts`. |
| Project Rules | A | `any` и сокращений нет, двуязычный TSDoc. |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

Автоматические исправления не потребовались.

## 3. Детальные замечания и баги (`P0`–`P3`)

- Нерешённых замечаний нет.
