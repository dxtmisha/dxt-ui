# Код-ревью сущности: `InputLanguage`

## 1. Резюме и оценка качества

- **Оценка**: **A (99/100) -> A (100/100)** после применённых исправлений
- **Область**: [InputLanguage/](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputLanguage/) и [D1InputLanguage/](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/InputLanguage/)
- **Пофайловые отчёты**:
  - [code_review_InputLanguage.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/InputLanguage/code_review_InputLanguage.md) — `A (100/100)`
  - [code_review_InputLanguageDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/InputLanguage/code_review_InputLanguageDesign.md) — `A (100/100)`
  - [code_review_InputLanguageInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/InputLanguage/code_review_InputLanguageInclude.md) — `A (98 -> 100/100)`

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чистое наследование от `InputCountry` / `InputCountryDesign` с заменой построителя списка на `MenuLanguageList`. |
| Dependencies & Usages | A | Barrel `index.ts`, `src/library/inputLanguage.ts`, `package.json`, `style.scss`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json` и `D1InputLanguage.vue` полностью согласованы. |
| Modernity vs Legacy | A | `DesignLogicAbstract`, ленивые геттер-фабрики, `canCreate` + `callInstance`, `compMod` в D1. |
| Component / Class / Hook Design | A | Стили флагов в D1 задаются через `compMod` (`menu`, `field`, `selectValue`) с сохранением `rect: false` для стрелки и кнопки `×`. |
| Security | A | Отсутствуют XSS-векторы и небезопасные операции. |
| Accessibility & ARIA | A | Наследует полную ARIA-обвязку `Select` (`combobox`, `listbox`, `aria-multiselectable`, `aria-invalid`, `<label for>`). |
| SSR & Isomorphism | A | Проверено в `InputLanguage.ssr.test.ts`, включая изоляцию `ServerStorage` и серверный флаг `f-vn`. |
| Memory Safety | A | Управляется `DesignLogicAbstract` и `FieldFormInclude`; `item` не создаётся в `multiple`. |
| Bugs & Edge Cases | A | Поддерживаются коды ISO 639-1, пустой `list`, `language`, `multiple`, `max`, `iconShow`, `selectValueAttrs`, `editValue`, `disabled`/`readonly`, очистка. |
| Unit Tests | A | `5/5` тестовых файлов `InputLanguage` + `7/7` Storybook `play`-тестов `D1InputLanguage`, `eslint`: 0, `vue-tsc`: 0. |
| Project Rules | A | Полное соответствие правилам `AGENTS.md`, `ai-prompt.md`, `ai-developer.md` и `ai-memory.md` (включая правило 9 о наследовании). |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

- Устранено дублирование `exposeItems` в `InputLanguageInclude.ts` через общую константу `INPUT_COUNTRY_EXPOSE_ITEMS`.
- Автоматически унаследованы `P2`-улучшения из `InputCountry` (`itemMap` O(1), `canCreate` для `item`, `getSelectValueBinds`, `resolveSelectedIcons`) и проброс `selectValueAttrs`; `compMod.field.iconAttrs` в `D1InputLanguage.vue` ограничен одиночным режимом (`!props.multiple`).

## 3. Детальные замечания и баги (`P0`–`P3`)

- Нерешённых `P0`/`P1`/`P2`/`P3` нет.
