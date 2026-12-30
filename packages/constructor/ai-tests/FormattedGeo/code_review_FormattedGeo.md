# Код-ревью: FormattedGeo.ts

Область: `src/constructors/FormattedGeo/FormattedGeo.ts`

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

Оркестратор: вся логика в геттере `item`, реактивность через свойства, `GeoRef` и `isMounted`. До монтирования возвращается исходное значение, расхождений гидратации нет. Вывод идёт текстовым узлом, XSS невозможен. Слушателей, таймеров и кэшей компонент не создаёт.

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
