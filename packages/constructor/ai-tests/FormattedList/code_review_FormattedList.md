# Код-ревью: FormattedList.ts

Область: `src/constructors/FormattedList/FormattedList.ts`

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

### P2 — документация `GeoIntl` / `GeoIntlRef`

Новый метод `list` не был описан в MDX (en, ru, vi) и в скилле i18n.

```diff
+### `list`
+`list( values: readonly string[], options?: Intl.ListFormatOptions ): string`
```

Проверка: 201/201 тестов форматтеров пройдены (Vitest), eslint без замечаний, vue-tsc без ошибок по этим файлам.

## 3. Detailed Findings & Bugs

- **P3**, FormattedList.ts: Строка вместо массива (вопреки типу) вызывает `TypeError`. TypeScript это запрещает.
