# Код-ревью сущности: `ClientOnly`

Директория: [ClientOnly](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ClientOnly)

## 1. Итог и оценка качества

**Оценка: A (100/100)**

Пофайловые отчёты:
- [code_review_ClientOnly.ts.md](./code_review_ClientOnly.ts.md) — **A (100/100)**
- [code_review_ClientOnlyDesign.md](./code_review_ClientOnlyDesign.md) — **A (100/100)**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Чёткое разделение на логический оркестратор (`ClientOnly.ts`) и рендер-слой (`ClientOnlyDesign.tsx`) |
| Зависимости и использование | A | Уровень 0, 0 зависимостей от других конструкторов; общий тип `ClientOnlyPropsInclude` в `src/types/clientOnlyTypes.ts` |
| Современность (vs Legacy) | A | Строгий TS, чистая SSR-гидратация без предупреждений |
| Дизайн сущности | A | Контракты согласованы между `index.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss` и `D1ClientOnly.vue` |
| Безопасность | A | Нет уязвимостей XSS / инъекций / утечек данных |
| Доступность и ARIA | N/A | Обёртка-прокси без собственного DOM-элемента |
| SSR и изоморфизм | A | В Node SSR при `clientOnly: true` возвращает `<!---->` и не выполняет код слота; при `clientOnly: false` рендерит HTML напрямую; конкурентные запросы изолированы |
| Безопасность памяти | A | Нет утечек ресурсов |
| Баги и граничные случаи | A | Дефолт `clientOnly: true`; `undefined` при прямом вызове оркестратора без `defaultsClientOnly` трактуется как немедленный рендер |
| Unit-тесты | A | `vitest`: 4/4 файлов, 21/21 тестов PASS; `eslint`: 0 ошибок; `vue-tsc --noEmit -p packages/constructor/tsconfig.app.json`: 0 ошибок |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, без `any` (кроме возврата слота `default` — правило 9 `ai-developer.md`), системные метки на месте |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

No automated fixes required (code is originally clean).

## 3. Подробные находки (`P0`–`P3`)

Блокирующих дефектов `P0`/`P1` и замечаний `P2` нет.

- **P3 (информационная заметка по `D1ClientOnly.vue`)** — [D1ClientOnly.vue:24-34](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/ClientOnly/D1ClientOnly.vue#L24-L34).
  - Сгенерированная обёртка `D1ClientOnly.vue` объявляет `classesToken` (`'d1-clientOnly': true`) и `stylesToken` (`{}`), но `ClientOnlyDesign.initRender()` возвращает слот `default` напрямую без обёртки, поэтому класс не навешивается в DOM. Это ожидаемое поведение безвёрткового (`wrapper-less`) компонента.
