# Код-ревью: FormattedPhone (сущность)

Область: `src/constructors/FormattedPhone/` целиком: экспорты, `props.ts`, типы, стили, тесты

## 1. Executive Summary & Quality Score

**Оценка: A → A** (99 → 99 из 100).

| Категория | Оценка |
| --- | --- |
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

Слои соблюдены: константы и типы вынесены, экспорт через `index.ts`, `unicode-bidi: plaintext` проверен в RTL. Зависимости есть в `package.json`. Метод `getIntl` повторяется в форматтерах так же, как в уже существующих конструкторах этой серии.

## 2. Applied Immediate Fixes

No automated fixes required (code is originally clean).

## 3. Detailed Findings & Bugs

- **P3**, FormattedPhone.ts: Отрицательное число форматируется как номер: знак отбрасывается. Практического сценария нет.
