# Код-ревью: FormattedName.ts

Область: `src/constructors/FormattedName/FormattedName.ts`

## 1. Executive Summary & Quality Score

**Оценка: B → A** (86 → 98 из 100).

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

### P1 — FormattedName.ts, `item`

`first: null` или `last: null` (обычный ответ API) роняли рендер с `TypeError: Cannot read properties of null (reading 'trim')`: значения по умолчанию при деструктуризации не действуют на `null`.

```diff
-    const { first = '', last = '', surname } = this.props
+    const { first, last, surname } = this.props
-      .fullName(last.trim(), first.trim(), surname?.trim(), this.props.short)
+      .fullName(last?.trim() ?? '', first?.trim() ?? '', surname?.trim(), this.props.short)
```

Проверка: 201/201 тестов форматтеров пройдены (Vitest), eslint без замечаний, vue-tsc без ошибок по этим файлам.

## 3. Detailed Findings & Bugs

- **P3**, `GeoIntl.fullName` (базовый класс): При `short` инициал берётся как `first[0]`: у имени, начинающегося с символа вне BMP (эмодзи, редкие иероглифы), получается половина суррогатной пары.
- **P3**, `GeoIntl.fullName` (базовый класс): В `en-US`/`de-DE` отчество не выводится, в `ru-RU` порядок «Фамилия Отчество Имя». Поведение закреплено тестами базы, не менялось.
