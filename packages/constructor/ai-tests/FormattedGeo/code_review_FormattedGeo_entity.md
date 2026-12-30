# Код-ревью: FormattedGeo (сущность)

Область: `src/constructors/FormattedGeo/` целиком: экспорты, `props.ts`, типы, стили, тесты

## 1. Executive Summary & Quality Score

**Оценка: A → A** (96 → 99 из 100).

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

### P2 — FormattedGeo.ts, FormattedGeoDesign.tsx, вики, демо

Описания не упоминали валюту после добавления `type="currency"`.

```diff
-Class for displaying the name of a country or a language by its code.
+Class for displaying the name of a country, a language or a currency by its code.
```

Проверка: 201/201 тестов форматтеров пройдены (Vitest), eslint без замечаний, vue-tsc без ошибок по этим файлам.

## 3. Detailed Findings & Bugs

- **P3**, `Intl.DisplayNames`: `ZZ` выводится как «Unknown Region»: это настоящая запись CLDR, а не ошибка.
