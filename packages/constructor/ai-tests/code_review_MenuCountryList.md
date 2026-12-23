# Code Review: `MenuCountryList.ts`

**Файл:** [MenuCountryList.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuCountry/MenuCountryList.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **82 / 100 (`B`, Frozen) → 100 / 100 (`A`, Fast Track)** *(RTL-изоляция вынесена в `MenuCountry/style.scss` без изменения строк в DOM; поведение `selectedNames[0]` для `DO`/`VA` задокументировано в TSDoc и `menuCountry.{en,ru}.mdx`)*
- **Гейт:** **Fast Track**

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое разделение на `getCountryItem`, `getPhoneCodeItem`, `getPhoneCodeSubItems`, `getSearch`, `getSearchCodes`. |
| Dependencies & Usages | A | Переиспользует `forEach`, `GeoFlagRef`, `GeoPhone`. |
| Modernity vs Legacy | A | Ленивое кэширование `flagListCache`, `readonly string[]`. |
| Component / Class / Hook Design | B | Формирует телефонные коды (`+84`, `+1-829`) без LTR bidi-изоляции. |
| Security | A | Нет опасных операций; строки экранируются при рендере. |
| Accessibility & ARIA | B | Перевёрнутый порядок знака `+` (`84+`) в RTL ухудшает восприятие кодов стран. |
| SSR & Isomorphism | A | Проходит `MenuCountry.ssr.test.ts` (`2/2`) в Node. |
| Memory Safety | A | Нет слушателей/таймеров. |
| Bugs & Edge Cases | C | **`P1`:** RTL-переворот `+84` → `84+` на `caption` (и аналогично на вложенных `label: "+1-829"`). |
| Unit Tests | A | `MenuCountryList.test.ts` (`6/6`) проходит. |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`, нет сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`P1` (`MenuCountry/style.scss:3-9`):** добавлена изоляция `direction: ltr; unicode-bidi: isolate;` для `#{ui.c('?listItem__caption')}` и `#{ui.c('?listGroup__list')} #{ui.c('?listItem__label')}` — подтверждено в Chromium RTL (`+86`, `+33`, `+49`, `+81`, `+7`, `+44`, `+1`, `+84`, `+1-829`).
2. **Документация (`MenuCountryList.ts:119-130`, `menuCountry.{en,ru}.mdx`):** задокументировано, что для стран с несколькими кодами (`DO`, `VA`) `selectedNames.value[0]` возвращает `"+<code>"`, а название страны хранится в `detail.label`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Нерешённых замечаний нет. *(Примечание: отсутствие `+1-809` в `search` родительской группы `DO` закреплено тестом `MenuCountryList.test.ts:137-138`; поиск по `'1-829'` и `'1829'` находит дочерний элемент `+1-829` корректно.)*
