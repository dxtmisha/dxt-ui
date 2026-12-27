# Код-ревью сущности: `CarouselPaginationItem`

Директория: [CarouselPaginationItem](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CarouselPaginationItem)

## 1. Итог и оценка качества

**Оценка: A (98/100)** (предыдущее ревью: `F 58/100` → после исправлений в `19d66d009`: `A- 91/100` → текущее полное пере-ревью: `A 98/100`).

Пофайловые отчёты:
- [code_review_CarouselPaginationItem.ts.md](./code_review_CarouselPaginationItem.ts.md) — **A (98/100)**
- [code_review_CarouselPaginationItemDesign.md](./code_review_CarouselPaginationItemDesign.md) — **A (100/100)**
- [code_review_CarouselPaginationItemInclude.md](./code_review_CarouselPaginationItemInclude.md) — **A (100/100)**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Чёткое разделение: оркестратор (`CarouselPaginationItem.ts`), слой рендера (`CarouselPaginationItemDesign.tsx`), включение в родителя (`CarouselPaginationItemInclude.ts`), вспомогательные файлы |
| Зависимости и использование | A | 0 зависимостей от других конструкторов; опирается только на базовые классы `AriaStaticInclude`, `EnabledInclude`, `EventClickInclude`, `TextInclude`, `ComponentIncludeAbstract` |
| Современность (vs Legacy) | A | Строгий TS, `readonly`, `??`, `mergeProps`, `@include ui.mediaPrefersReducedMotion` / `ui.mediaForcedColors` |
| Дизайн сущности | A | Контракты согласованы между `basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `index.ts` и `d1/CarouselPaginationItem/styleToken.scss` |
| Безопасность | A | Нет XSS-векторов, `href` принудительно очищается для `<button>` |
| Доступность и ARIA | A | `role="tab"`, `aria-selected`, `aria-disabled` (учитывает `readonly` и `disabled`), `aria-label`, roving `tabindex`, `forced-colors` (включая различие `selected:disabled`), `reduced-motion`, обратный масштаб `::after` для цели 24×24 px |
| SSR и изоморфизм | A | Node SSR тест подтверждает корректный HTML без DOM-глобалов и изоляцию `TextInclude` по запросам через `ServerStorage` |
| Безопасность памяти | A | Утечек ресурсов нет |
| Баги и граничные случаи | A | `value: 0` / `'0'`, fallback `value ?? index`, пустые/`null`/`undefined` без метки, `scale: 'none'` исключён из порядка Tab |
| Unit-тесты | A | `vitest`: 5/5 файлов, 23/23 тестов PASS; `eslint`: 0 ошибок; `vue-tsc --noEmit -p packages/constructor/tsconfig.app.json`: 0 ошибок |
| Правила проекта | A | В `types.ts` возврат слота `default` — `any` (исключение правила 9 `ai-developer.md`), системные метки не нарушены, двуязычный JSDoc/TSDoc |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

No automated fixes required (code is originally clean).

В ходе текущего пере-ревью актуализирована документация ревью: исправлено устаревшее утверждение о поведении `EventClickInclude` при `props.to` (добавлено упоминание нового события `clickTo` из коммита `19d66d009`).

## 3. Подробные находки (`P0`–`P3`)

Блокирующих находок `P0`/`P1` и замечаний `P2` нет.

- **P3 (уточнение контракта `to` → `clickTo`)** — [EventClickInclude.ts:196-198](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/EventClickInclude.ts#L196-L198), [CarouselPaginationItem.ts:101-104](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CarouselPaginationItem/CarouselPaginationItem.ts#L101-L104).
  - При `props.to` и активном состоянии `EventClickInclude` выполняет `RouterItemRef.push(to)`, вызывает `event.prevent()`, **не** эмитит `click`/`clickLite`, но **эмитит `clickTo`** с `this.getOptions(event)`.
  - В `CarouselPaginationItem.unit.test.ts` **исправлено**: добавлена проверка эмита `clickTo` и отсутствия `click`/`clickLite` при `props.to` (**100/100 Grade A**).
- **P3 (визуальное отличие `readonly` в D1)** — [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CarouselPaginationItem/styleToken.scss).
  - Подтверждено визуальным тестом `TC-VIS-002`: для `--readonly` нет отдельного токена непрозрачности в `d1` (убран только `cursor: pointer`, выставлены `aria-disabled="true"` и `tabindex="-1"`). Для конструктора это не дефект; решение о визуальном отличии `readonly` остаётся на стороне дизайн-системы `d1`.
- **P3 (насыщенность `palette="white"` на светлой поверхности)** — подтверждено визуальным тестом `TC-VIS-002` на демо-странице: выбранный индикатор с `palette="white"` сливается с белым фоном карточки.
