# Код-ревью сущности: `PageMain`

## 1. Резюме и оценка качества

**Итоговая оценка:** **A (98 → 100 / 100)** после автоисправления `P2` в `PageMain.ts`.

Охват сущности: `PageMain.ts`, `PageMainDesign.tsx`, `properties.json`, `props.ts`, `types.ts`, `basicTypes.ts`, `style.scss`, `index.ts`, `packages/constructor/src/library/pageMain.ts`, тесты `__tests__/`, вики (`packages/wiki`) и реализация `D1PageMain` (`packages/d1/src/components/Ui/PageMain/`).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 100% | Чёткое разделение: абстрактный контракт и структурный SCSS-миксин в `@dxtmisha/constructor`, привязка к `--d1-layout-*` в `@dxtmisha/d1`. |
| Dependencies & Usages | 100% | Нет коллизий имён (`.d1-pageMain` не конфликтует с корневым `.d1-main` на `<body>`), корректные экспорты `./PageMain` и `./D1PageMain`. |
| Modernity vs Legacy | 100% | CSS-логические отступы (`@include ui.paddingX`/`ui.paddingY`), `ui.flexStretchY`, `ui.fluid`. |
| Component / Class / Hook Design | 100% | Минималистичный API (`tag`, `area`, слот `default`, `expose().elementHtml`). |
| Security | 100% | Нет векторов XSS или инъекций. |
| Accessibility & ARIA | 100% | Семантический `<main>` по умолчанию; полная передача ARIA-атрибутов. |
| SSR & Isomorphism | 100% | Проверено в Node SSR с изоляцией конкурентных запросов (`PageMain.ssr.test.ts`). |
| Memory Safety | 100% | Отсутствуют таймеры, глобальные слушатели и утечки. |
| Bugs & Edge Cases | 100% | Пустые/пробельные значения `tag` безопасно откатываются на `'main'`. |
| Unit Tests | 100% | 14/14 Vitest-тестов в `@dxtmisha/constructor` + 2/2 Storybook `play`-теста в `@dxtmisha/storybook`. |
| Project Rules | 100% | Все маркеры `// :* [!]` сгенерированы CLI (`dxt-constructor` / `dxt-ui`), ESLint — 0 ошибок. |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

- См. [`code_review_PageMain.ts.md`](./code_review_PageMain.ts.md): исправлен граничный случай пустой/пробельной строки в `PageMain.tag` через `isFilled(this.props.tag) ? this.props.tag : 'main'` с добавлением unit-тестов.

## 3. Подробные замечания (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` нет.
