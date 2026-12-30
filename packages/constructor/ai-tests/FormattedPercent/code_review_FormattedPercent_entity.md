# Код-ревью: FormattedPercent (сущность)

Область: `src/constructors/FormattedPercent/` целиком: экспорты, `props.ts`, типы, стили, тесты

## 1. Executive Summary & Quality Score

**Оценка: A → A** (97 → 100 из 100).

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

### P2 — FormattedPercent.ts, `getOptions`

`fractionDigits` вне диапазона (`-1`, `200`) вызывал `RangeError` в `Intl`, и выводилось `0.33332999999999996` без формата. Значение ограничено диапазоном 0…20.

```diff
-    return { maximumFractionDigits: this.props.fractionDigits }
+    const digits = toNumberOrUndefined(this.props.fractionDigits)
+    return { maximumFractionDigits: digits === undefined ? undefined : Math.min(Math.max(Math.trunc(digits), 0), FRACTION_DIGITS_MAX) }
```

Проверка: 201/201 тестов форматтеров пройдены (Vitest), eslint без замечаний, vue-tsc без ошибок по этим файлам.

## 3. Detailed Findings & Bugs

Открытых замечаний нет.
