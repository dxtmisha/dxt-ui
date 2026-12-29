# Код-ревью: `PriceDesign.tsx`

## 1. Резюме и оценка качества

- **Оценка**: **B (88/100) -> A (100/100)**
- **Файл**: [PriceDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Price/PriceDesign.tsx)
- **Назначение**: Рендер частей цены.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Соответствует структуре конструкторов. |
| Dependencies & Usages | A | Импорты только внутри слоёв, лишних нет. |
| Modernity vs Legacy | A | Устаревших приёмов не найдено. |
| Component / Class / Hook Design | A | Ответственность разделена. |
| Security | A | `v-html` и `eval` нет. |
| Accessibility & ARIA | A | Старая цена подписана скрытым текстом. |
| SSR & Isomorphism | A | Прямых обращений к браузерным API нет. |
| Memory Safety | A | Утечек не найдено. |
| Bugs & Edge Cases | A | Открытых ошибок не найдено. |
| Unit Tests | A | `Price.test.ts`. |
| Project Rules | A | `any` и сокращений нет. |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

- **P1, Доступность**: Со своим слотом `old` подпись «Old price» объявлялась и без старой цены. Теперь подпись только при `hasOld()`. Добавлен тест.

Проверка после исправлений: `vitest` 9088/9088, `eslint` без замечаний, сборки `constructor` и `d1` проходят.

## 3. Детальные замечания и баги (`P0`–`P3`)

- Нерешённых замечаний нет.
