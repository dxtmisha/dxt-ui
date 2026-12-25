# Код-ревью сущности: `NavigationItem` (`constructor` + `D1NavigationItem` + наследуемый `ListItem`)

- **Директория конструктора:** [`NavigationItem`](../../src/constructors/NavigationItem)
- **Базовый конструктор (наследование):** [`ListItem`](../../src/constructors/ListItem)
- **UI-обёртка D1:** [`D1NavigationItem.vue`](../../../d1/src/components/Ui/NavigationItem/D1NavigationItem.vue) (`link|listItem: "{?listItem}"` -> [`D1ListItem/properties.json`](../../../d1/src/components/Ui/ListItem/properties.json))
- **Отдельные отчёты по файлам:**
  - [`code_review_NavigationItem.ts.md`](./code_review_NavigationItem.ts.md) (`99/100`, `Grade A`)
  - [`code_review_NavigationItemDesign.tsx.md`](./code_review_NavigationItemDesign.tsx.md) (`99/100`, `Grade A`)

---

## 1. Итоговое резюме и оценка качества

- **Оценка качества сущности:** **`72 / 100 (Grade C, до исправлений)` → `99 / 100 (Grade A, Fast Track)`** — все `5` находок `P1`, `5` находок `P2` и `1` замечание `P3` (`#caption`/`#suffix` `color-opacity` при `disabled`), выявленные в наследуемых [`ListItem`](../../src/constructors/ListItem), [`D1ListItem/properties.json`](../../../d1/src/components/Ui/ListItem/properties.json), [`wikiDescriptionsNavigationItem.ts`](../../../wiki/src/media/descriptions/wikiDescriptionsNavigationItem.ts) и [`DemoNavigationItemPage.vue`](../../../demo/src/pages/components/DemoNavigationItemPage.vue), исправлены, пересобраны (`constructor` + `d1`) и подтверждены в кроссбраузерном тестировании.
- **Гейт ревью:** **Fast Track (`Grade A`)** — `0` неразрешённых `P0`/`P1`/`P2`.
- **Проверенные зависимости и проверка сборки/тестов:**
  - [`EnabledInclude.ts`](../../src/classes/EnabledInclude.ts) и [`EventClickInclude.ts`](../../src/classes/EventClickInclude.ts) — проверены и покрыты тестами.
  - После всех правок выполнены без ошибок: пересборка [`@dxtmisha/wiki`](../../../wiki), регенерация `npm --prefix packages/d1 run ui -- --name navigationItem`, `eslint`, `tsc --noEmit` (`constructor`), `vue-tsc --noEmit` (`constructor`, `d1`, `demo`), Storybook-тесты [`D1NavigationItem.stories.ts`](../../../d1/src/components/Ui/NavigationItem/D1NavigationItem.stories.ts) (`11/11`), полный прогон Vitest по `NavigationItem`, `ListItem` и всем зависимым/сопутствующим конструкторам (`92/92` файлов, `471/471` тестов), а также сборки `packages/constructor` и `packages/d1`.
  - Токены перегенерированы командами `npm --prefix packages/d1 run ui -- --name listItem` и `navigationItem`, обновившими [`D1ListItem/styleToken.scss`](../../../d1/src/components/Ui/ListItem/styleToken.scss) и [`D1NavigationItem/styleToken.scss`](../../../d1/src/components/Ui/NavigationItem/styleToken.scss).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | `NavigationItem` чётко наследует `ListItem`, `ListItemDesign`, `listItem.mixinListItem` и `{d.listItem}` |
| Dependencies & Usages | A | Все 18 прямых/транзитивных зависимостей `ListItem` проверены; после фиксов перепроверены все зависимые директории в Vitest (`92/92`, `471/471`) |
| Modernity vs Legacy | A | `ConstrItems`, `canCreate`, `callInstance`, `mergeProps`, `:where(button)`, CSS `inert` |
| Component / Class / Hook Design | A | `<a>` и `<button>` сброшены от UA-стилей, `&__caption`/`&__suffix` корректно переносятся на узких экранах |
| Security | A | `href`/`to` удаляются при `!enabled.isEnabled`; XSS-нагрузка экранируется (`xssImgCount: 0`) |
| Accessibility & ARIA | A | `0` нарушений `axe-core` в Light и Dark; видимый `:focus-visible` (`4px solid`), `forced-colors` (`dashed`), `prefers-reduced-motion: 0s`, `inert` на `__control`, валидные роли без `aria-selected` на `menuitem` |
| SSR & Isomorphism | A | Проходит Node SSR (`NavigationItem.ssr.test.ts`), без прямого обращения к DOM при инициализации |
| Memory Safety | A | Корректное размонтирование и очистка `IntersectionObserver` / DOM-рефов |
| Bugs & Edge Cases | A | Исправлены `selected + disabled` (`transparent` фон), `disabled` `#caption`/`#suffix` (`{sys.opacity.surface.disabled}`), `z-index: 4` у `&__control` поверх `--fill--custom:before` (`z-index: 2`) и `cursor: default` при `[aria-disabled="true"]` |
| Unit Tests | A | `92/92` файлов (`471/471` тестов) Vitest; `11/11` Storybook-тестов `D1NavigationItem.stories.ts`; `tsc`, `vue-tsc` (`constructor`, `d1`, `demo`) и `eslint` — `0` ошибок |
| Project Rules | A | Вспомогательные файлы (`props.ts`, `types.ts`, `basicTypes.ts`, `index.ts`, `properties.json`, `style.scss`) согласованы; системные метки `// :* [!]` сохранены; токены сгенерированы скриптом `d1` |

---

## 2. Сводка выполненных исправлений (`P1`–`P3`)

1. **`P1-1` (`ListItem.ts:242-250` + `wikiDescriptionsNavigationItem.ts:533` + `ListItem.unit.test.ts` + `NavigationItem.unit.test.ts`):** удалён `case 'menuitem':` из ветки `AriaStaticInclude.selected`, устранена ошибка `axe-core` `aria-allowed-attr`.
2. **`P1-2` (`ListItemDesign.tsx:166-179` + `NavigationItemDesign.test.ts`):** обёртка `__control` отмечена `aria-hidden="true"` и `inert`, что устранило `11` ошибок `nested-interactive`, `10` ошибок `label` и лишний `Tab`-стоп.
3. **`P1-3` (`D1ListItem/properties.json:14-16` + `ListItem/style.scss:230-241`):** добавлен токен `"focus-visible": { "outline": "{outline.md}" }` и выполен правильный порядок `@include ui.forcedColorsFocus;` после `--selected`/`--disabled` (`4px` синее кольцо и `dashed` в `forced-colors`).
4. **`P1-4` (`ListItem.ts:223-227, 258-272, 354-371` + `ListItem/style.scss:142-147`):** добавлен `getRole()` (`link` при `tag === 'a'` + `href`/`to` + `!enabled`), `AriaStaticInclude.disabled(!this.i('enabled').isEnabled)`, удаление `href`/`to` из `binds` при `!enabled.isEnabled` и `cursor: default` по `&[aria-disabled="true"]`.
5. **`P1-5` (`ListItem/style.scss:15-33`):** добавлены `color: inherit; text-decoration: none;`, `@include ui.hover { text-decoration: none; }` и `&:where(button)` (полная ширина `1246px`, наследуемые шрифт и выравнивание в Chrome/Firefox/WebKit для Light и Dark).
6. **`P2-1` (`ListItem/style.scss:37-42`):** добавлен блок повышенной специфичности `&#{&} { @include ui.mediaPrefersReducedMotion { transition-duration: 0s; transition-property: none; } }`, перекрывающий `transition` из токенов (`transitionDuration === '0s'`).
7. **`P2-2` & `P3-3` (`D1ListItem/properties.json:62-75`):** в состоянии `disabled` задан `"background-color": "transparent"` (исправлен `selected + disabled`), а `#caption` и `#suffix` переведены с `color-opacity: "0"` на `"{sys.opacity.surface.disabled}"`.
8. **`P2-3` (`ListItem/style.scss:131`):** для `&__control` добавлен `z-index: 4` (поверх `--fill--custom:before` с `z-index: 2`).
9. **`P2-4` (`ListItem/style.scss:94-109`):** в `&__caption` и `&__suffix` `ui.flexDynamic` и `overflow-wrap: anywhere` заменены на `flex: 0 1 auto` / `flex: 1 1 auto`, `min-width: 0` и `overflow-wrap: break-word` — слова на `375px` больше не разрываются.
10. **`P2-5` (`DemoNavigationItemPage.vue`):** добавлены `useMeta().setTitle('NavigationItem')`, `tag-header="h2"` на `<D1Group>`, семантические обёртки `role="listbox"` / `role="menu"` / `<ul>`, `role="link"` для standalone-ссылок, убран конфликтующий `aria-label` на `Keyboard Focusable Item`, заменены интерактивные слоты на декоративные `D1Icon` + `D1Badge overlap="static"`, добавлены примеры `Selected + Disabled`, `Disabled Metadata`, `Loading Hidden Object (enabled)`, `Custom Fill + Checkbox` и контрастные цвета `fill`.

---

## 3. Подробные находки и остаточные замечания (`P0`–`P3`)

- Нерешённых находок уровня `P0`, `P1` и `P2` нет (`0`).
- **Остаточные `P3`:**
  1. В [`ListItem/properties.json`](../../src/constructors/ListItem/properties.json) не продублирован ключ `#suffix` (элемент присутствует в `ListItem/style.scss:102` и [`D1ListItem/properties.json:31`](../../../d1/src/components/Ui/ListItem/properties.json#L31); намеренно не добавлялся, чтобы не выполнять не запрашиваемый `npm run constructor`).
  2. Дженерик `HTMLDivElement` в [`ListItemDesign.tsx:27`](../../src/constructors/ListItem/ListItemDesign.tsx#L27) и [`ListItem/types.ts:42`](../../src/constructors/ListItem/types.ts#L42) при `defaultsNavigationItem.tag === 'a'` соответствует общей конвенции `Button`/`Cell`.
