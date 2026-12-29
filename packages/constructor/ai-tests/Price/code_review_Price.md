# Код-ревью: `Price.ts`

## 1. Резюме и оценка качества

- **Оценка**: **A (100/100)**
- **Файл**: [Price.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Price/Price.ts)
- **Назначение**: Оркестратор цены, расчёта скидки и опциональной микроразметки `Offer`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | `schema` добавлен в `PriceConstructors` и `constructorItems` в алфавитном порядке. |
| Dependencies & Usages | A | Ленивое создание через `canCreate: () => PriceSchema.is(this.props)`. |
| Modernity vs Legacy | A | Соответствует `DesignLogicAbstract`. |
| Component / Class / Hook Design | A | Геттер `binds` возвращает `callInstance('schema', item => item.binds, {})`. |
| Security | A | `v-html` и `eval` нет. |
| Accessibility & ARIA | A | Подпись старой цены сохранена. |
| SSR & Isomorphism | A | Прямых обращений к браузерным API нет. |
| Memory Safety | A | Утечек нет. |
| Bugs & Edge Cases | A | Скидка и `Offer` проверены на `0`, отрицательной цене и отсутствии валюты. |
| Unit Tests | A | `Price.test.ts`, `Price.ssr.test.ts`. |
| Project Rules | A | `any` и сокращений нет. |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

- Предыдущие правки сохранены. После добавления `PriceSchema` исправления не потребовались.

## 3. Детальные замечания и баги (`P0`–`P3`)

- Нерешённых замечаний нет.
