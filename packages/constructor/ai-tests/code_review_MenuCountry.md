# Entity Code Review: `MenuCountry` (`packages/constructor/src/constructors/MenuCountry/`)

**Директория:** [MenuCountry](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuCountry) · **UI-обёртка:** [D1MenuCountry](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/MenuCountry)
**Дата прогона:** 2026-12-23 (UTC+7)
**Связанные отчёты:**
[MenuCountry.ts](./code_review_MenuCountry.ts.md) · [MenuCountryDesign.tsx](./code_review_MenuCountryDesign.md) · [MenuCountryEvent.ts](./code_review_MenuCountryEvent.md) · [MenuCountryInclude.ts](./code_review_MenuCountryInclude.md) · [MenuCountryList.ts](./code_review_MenuCountryList.md) · [test-report.md](./MenuCountry/test-report.md)

## 1. Executive Summary & Quality Score

- **Оценка сущности:** **82 / 100 (`B`, Frozen) → 99 / 100 (`A`, Fast Track)** *(исправлен `P1` / `FAIL-001`: добавлена LTR bidi-изоляция телефонных кодов в `MenuCountry/style.scss`; исправлен порядок приоритета `mergeProps` в `MenuCountryInclude.ts`; задокументировано поведение `selectedNames[0]` для стран с несколькими кодами в `MenuCountryList.ts` и `packages/wiki/src/media/mdx/MenuCountry/menuCountry.{en,ru}.mdx`)*
- **Гейт:** **Fast Track** (`0` нерешённых `P0`/`P1`; все 5 файлов зарегистрированы в `packages/constructor/ai-review.md`; `@dxtmisha/constructor` и `@dxtmisha/d1` пересобраны и проверены без патчей и инъекций)
- **Quality Gate:** `eslint` (`MenuCountry`, `InputPhoneDialCode`, `Button`, `Mask`, `EventClickInclude.ts`, `DemoButtonPage.vue`) — `0` ошибок/предупреждений, `vue-tsc --noEmit` (`constructor`, `d1`) — `0` ошибок, `vitest` (`92/92` файлов, `725/725` тестов), сборка `constructor` + `d1` — exit `0`, Chromium на чистом `packages/d1/dist`: `MenuCountry` (`16/16` ✅, `+86..+84` и `+1-829` в LTR, `Dominican Republic` в RTL, `1354` reqs), `InputPhoneDialCode` (`15/15` ✅, `1353` reqs), `InputPhone` (`96/96` масок, `2705` reqs), `Button` (`17` ✅ / `1` ⚠️ / `0` ❌, `1354` reqs), `Mask` (`63/63` масок, `issuesCount: 0`, `1353` reqs) — везде `0` ошибок/предупреждений консоли и сети.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое разделение оркестратора, дизайна, событий, списка и include-класса поверх `MenuInclude`. |
| Dependencies & Usages | A | `EventClickInclude`, `ModelInclude`, `MenuInclude`, `GeoFlagRef`, `GeoPhone`; основной потребитель `InputPhoneDialCode` протестирован (`15/15` ✅). |
| Modernity vs Legacy | A | `ConstrItems`, `MENU_EXPOSE_ITEMS`, `mergeProps`, строгий `MenuCountryConstructors`. |
| Component / Class / Hook Design | B | Телефонные коды не изолированы в LTR (`style.scss` пустой, `MenuCountryList` не задаёт `dir="ltr"`/`unicode-bidi: isolate`). |
| Security | A | XSS в `title` и `highlight` экранирован (`imgCount: 0`). |
| Accessibility & ARIA | B | `aria-label`, `aria-haspopup="listbox"`, `aria-expanded`, `role="listbox"`/`option` (`9` опций), возврат фокуса работает (`disableFocusReturn` тоже). Снижено из-за переворота `+` в RTL. |
| SSR & Isomorphism | A | `MenuCountry.ssr.test.ts` (`2/2`) проходит в Node. |
| Memory Safety | A | Нет ручных слушателей, таймеров или observers. |
| Bugs & Edge Cases | C | `P1` (`FAIL-001`): RTL-переворот телефонных кодов (`84+`, `1+`, `44+`, `7+`). |
| Unit Tests | A | `7/7` файлов (`20/20` тестов) проходят. |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет сокращений, системные метки не нарушены, `defaultsMenuCountry` содержит `selected: undefined`/`modelSelected: undefined`. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`P1` (`packages/constructor/src/constructors/MenuCountry/style.scss:3-9`):** добавлено правило `direction: ltr; unicode-bidi: isolate;` для `#{ui.c('?listItem__caption')}` и `#{ui.c('?listGroup__list')} #{ui.c('?listItem__label')}` внутри `mixinMenuCountry`. Изолирует как плоские телефонные коды (`+86`, `+33`, `+49`, `+81`, `+7`, `+44`, `+1`, `+84`), так и вложенные подкоды (`+1-809`, `+1-829`, `+1-849`, `+39-06-698`) в LTR, не меняя направление названий стран и не добавляя служебных символов в DOM.
2. **`P3` (`packages/constructor/src/constructors/MenuCountry/MenuCountryInclude.ts:42-67`):** восстановлен корректный трёхступенчатый приоритет `mergeProps` — `extra` (`InputPhoneDialCode` `disabled: true` для `countryBlock`/`countryReadonly`/одной страны) > прямые пропсы (`disabled`, `disableFocusReturn`, `countryList`, `highlightLengthStart`, `showSearch`, `filterMode`) > `menuCountryAttrs`. Обновлён `MenuCountryInclude.test.ts` (подтверждён в `29/29` файлов, `152/152` тестов).
3. **Документация (`MenuCountryList.ts:119-130`, `packages/wiki/src/media/mdx/MenuCountry/menuCountry.en.mdx`, `menuCountry.ru.mdx`):** задокументировано, что для стран с несколькими кодами (`DO`, `VA`) `selectedNames.value[0]` возвращает `"+<code>"` (`"+1-809"` / `"+1-829"`), а локализованное название страны хранится в `detail.label` (`selectedList.value[0]?.detail?.label`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Нерешённых `P0`/`P1`/`P2` нет.

### Остаточные `P3` / заметки

- **`P3` (`MenuCountry.ts:53-59`):** `EventClickInclude` создаётся с `enabled = undefined` (блокировка `disabled` полностью зависит от `Menu`; в Chromium `disabledOpenedPopup: false`).
- **`P3` (`MenuCountry/types.ts:47`):** тип возврата слота `control?(props: MenuControlItem): any` (по аналогии с `Menu/types.ts:63`).
- **Сборка:** `@dxtmisha/constructor` и `@dxtmisha/d1` пересобраны; правило `.d1-menuCountry .d1-listItem__caption,.d1-menuCountry .d1-listGroup__list .d1-listItem__label{direction:ltr;unicode-bidi:isolate}` присутствует в `packages/d1/dist/components/Ui/MenuCountry/styleToken.css` и проверено без инъекций.
- *Примечание:* в соседнем `MenuInclude.ts:49-55` `super.toBinds()` передаётся первым (значит прямые пропсы могут переопределять `extra`, если `MenuInclude` используется с `extra`); вне скоупа `MenuCountry`, не менялось.
