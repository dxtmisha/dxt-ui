# Код-ревью: FormattedFileSize (сущность)

Область: `src/constructors/FormattedFileSize/` целиком: экспорты, `props.ts`, типы, стили, тесты

## 1. Executive Summary & Quality Score

**Оценка: A → A** (95 → 98 из 100).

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

### P2 — FormattedFileSize.ts, `item`

В `sizeFile` уходила исходная строка: для `value="5 MB"` выводилось `5 ` с обрезанной единицей. Теперь передаётся разобранное число.

```diff
-    if (isNull(value) || toNumberOrUndefined(value) === undefined) {
+    const size = toNumberOrUndefined(value)
+    if (size === undefined) {
-    return this.getIntl().sizeFile(value, this.props.unit)
+    return this.getIntl().sizeFile(size, this.props.unit)
```

Проверка: 201/201 тестов форматтеров пройдены (Vitest), eslint без замечаний, vue-tsc без ошибок по этим файлам.

## 3. Detailed Findings & Bugs

- **P3**, `GeoIntl.sizeFile` (базовый класс): Переход к следующей единице только выше 1024: `1024` выводится как `1,024 byte`. Отрицательные значения не масштабируются.
- **P3**, `toNumber` (базовый пакет): Экспоненциальная строка `"1e9"` читается как `19`.
