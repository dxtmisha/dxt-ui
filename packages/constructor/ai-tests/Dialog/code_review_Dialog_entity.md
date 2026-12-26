# Код-ревью сущности: `Dialog` (Constructor + `D1Dialog`)

- **Сущность:** [`packages/constructor/src/constructors/Dialog/`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dialog) + [`packages/d1/src/components/Ui/Dialog/`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Dialog)
- **Пофайловые отчёты:**
  - [`code_review_Dialog.ts.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Dialog/code_review_Dialog.ts.md) — `Grade A (82 → 98/100)`
  - [`code_review_DialogDesign.tsx.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Dialog/code_review_DialogDesign.tsx.md) — `Grade A (96 → 100/100)`
- **Зависимости:** `Modal`, `Icon`, `Window`, `Bars`, `Actions`, `DescriptionInclude`, `LabelInclude`, `TextInclude`
- **Статус финализации:** ✅ **Готово (`Grade A — 98/100`)** — Stage 4 регрессия пройдена (`23 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`), `0` открытых P0–P3.

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **Grade A — `76/100 → 98/100`** *(исправлены 2 `P1`, 3 `P2` и 1 `P3`; 1 неблокирующее улучшение базового класса `ModalAbstract` передано в `shared_fixes_needed`)*
- **Вспомогательные файлы и D1-обёртка:**
  - `basicTypes.ts`, `index.ts`, `types.ts`, `properties.json`, `style.scss`: проверены, соответствуют архитектуре `Modal` (системные метки `// :* [!]` не затронуты).
  - `props.ts`: удалён бесхозный комментарий `/** Style / Стили */`.
  - `packages/d1/src/components/Ui/Dialog/properties.json`: исправлен confirmed `P1`-баг `width: "auto"` по аналогии с `D1Modal` (`P1-3`).
  - **Stage 4 ре-чек правок регрессии (`FAIL-1` / `FAIL-2`):**
    - `packages/constructor/src/constructors/Dialog/style.scss`: добавлен `@include ui.wrapAnywhere;` на `&__information` и `&__label, &__description` — корректно, использует системный миксин `@dxtmisha/styles`.
    - `packages/d1/src/components/Ui/Dialog/props.ts`: экспортирован `defaultButtonClose = { outline: true } as const` — безопасно, без мутаций.
    - `packages/d1/src/components/Ui/Dialog/D1Dialog.vue`: реактивный `dialogProps` разворачивает строковый `buttonClose` в `{ ...defaultButtonClose, label: props.buttonClose }`, сохраняя `null`, `undefined` и объектные значения без изменений.
- **Тесты и линтер:**
  - `npx vitest run src/constructors/Dialog`: **4 файла, 20 тестов — 100% pass, 0 warnings/errors**
  - `npx eslint` (`D1Dialog.vue`, `D1Dialog/props.ts`, `Dialog.ts`, `DialogDesign.tsx`, `Dialog/props.ts`): **0 ошибок, 0 предупреждений**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | Good | Чистое расширение `ModalAbstract` / `ModalDesignAbstract`; рефакторинг дженерика `CONSTRUCTORS` в `ModalAbstract` вынесен в `shared_fixes_needed` |
| Dependencies & Usages | Pass | Убраны лишние импорты `getBind`, `isFilledOrNumber`, `BarsInclude`; `D1Dialog.vue` не регистрирует неиспользуемый `D1Image` |
| Modernity vs Legacy | Pass | `mergeProps` вместо `getBind`, корректные Vue 3 контракты |
| Component / Class / Hook Design | Pass | Устранён баг потери `@ok`/`@close`, упорядочены методы в `DialogDesign.tsx`, исправлен токен `width="auto"` в `D1Dialog` |
| Security | Pass | Нет `v-html`/`innerHTML`/небезопасных URL или загрязнения прототипа |
| Accessibility & ARIA | Pass | Валидная связь `aria-labelledby`/`aria-describedby` в клиенте и SSR, паритет `getTitleId`/`getLabelId`/`getDescriptionId` с `ModalAbstract`, `Icon` ставит `aria-hidden="true"` по умолчанию |
| SSR & Isomorphism | Pass | Полная изоляция запросов `ServerStorage`, проверен рендер `0`, Unicode и ARIA ID в Node SSR |
| Memory Safety | Pass | Нет утечек слушателей, таймеров или наблюдателей; ленивая аллокация подкомпонентов |
| Bugs & Edge Cases | Pass | Исправлены `onClick` override на кнопках, `width="auto"` в `D1Dialog`, паритет пробельного `barsDescription` и `undefined`-перезапись `label`/`value` |
| Unit Tests | Pass | Покрыты `Dialog.unit.test.ts` (8), `Dialog.test.ts` (4), `DialogDesign.test.ts` (4), `Dialog.ssr.test.ts` (4) |
| Project Rules | Pass | 0 `any`, двуязычный TSDoc `EN / RU`, `TextInclude`, сохранены все `// :* [!]` метки |

## 2. Applied Immediate Fixes

1. **`packages/constructor/src/constructors/Dialog/Dialog.ts:1,251-278,346-383` (`P1`):** заменён `getBind` на `getButtonBind` с `mergeProps`, устранив потерю событий `@ok` / `@close` при передаче пользовательского `onClick` в `buttonOk` / `buttonClose` и защитив дефолтные `label` / `value` от перезаписи `undefined`.
2. **`packages/d1/src/components/Ui/Dialog/properties.json:21-26` (`P1`):** добавлены `"=?window-width": "auto"` и `"&:not(.?window--fullscreen) .?window__body": { "width": "auto" }` для модификатора `width.auto` (аналогично фиксу `D1Modal P1-3`). Требуется `npm run ui -- --name dialog` и пересборка `d1`.
   ```diff
   -    "auto": {},
   +    "auto": {
   +      "=?window-width": "auto",
   +      "&:not(.?window--fullscreen) .?window__body": {
   +        "width": "auto"
   +      }
   +    },
   ```
3. **`packages/constructor/src/constructors/Dialog/Dialog.ts:14,121-126,393-431` (`P2`):** удалены избыточные `ariaLabelledby`/`ariaDescribedby` в `extraWindow`; `getDescriptionId()` и `getLabelId()` переведены на `this.hasBarsDescription()` и `this.hasBarsLabel()`.
4. **`packages/constructor/src/constructors/Dialog/DialogDesign.tsx:40-147` (`P2`):** переупорядочены методы (`renderContent`, `renderInformation` → `initClasses`, `initItem`, `initRender`).
5. **`packages/constructor/src/constructors/Dialog/props.ts:36` (`P3`):** удалён бесхозный комментарий `/** Style / Стили */`.
   ```diff
   -    /** Style / Стили */
        /** Icon for the dialog / Иконка для диалогового окна */
        icon?: IconValue<Icon>
   ```
6. **Тесты (`__tests__/Dialog.{unit,test,ssr}.test.ts`, `DialogDesign.test.ts`):** добавлены регрессионные проверки композиции `onClick`/`class`, `undefined`/`''`/`0`, `getTitleId()`, пробельного `barsDescription`, `initClasses()`, `initExpose()` и соответствия SSR `aria-labelledby`/`aria-describedby` отрендеренным `id`.

## 3. Detailed Findings & Bugs

- **✅ `P1` — Потеря `@ok` / `@close` при пользовательском `onClick` (`Dialog.ts:255-285`):** исправлено, подтверждено тестами.
- **✅ `P1` — Пустой `width.auto` в `D1Dialog/properties.json:21`:**
  - *Трассировка:* `<D1Dialog width="auto">` → добавляется класс `.d1-dialog--width--auto`, для которого в `D1Dialog/styleToken.scss` отсутствовали правила → срабатывает дефолт `.d1-window--width--md` (`768px`) вместо `auto`.
  - *Статус:* ✅ Исправлено в `packages/d1/src/components/Ui/Dialog/properties.json`; требуется регенерация `D1Dialog/styleToken.scss` (`needs_d1_ui_regen: true`).
- **✅ `P2` — Дублирование проверок `Bars` и избыточный проброс ARIA в `Dialog.ts`:** исправлено.
- **✅ `P2` — Нарушение порядка методов в `DialogDesign.tsx`:** исправлено.
- **✅ `P3` — Бесхозный комментарий `/** Style / Стили */` в `props.ts:36`:** удалён.
- **ℹ️ `shared_fixes_needed` — Дженерик `CONSTRUCTORS` в `ModalAbstract.ts`:** сделать `ModalAbstract` параметризованным по `<CONSTRUCTORS extends ModalConstructors = ModalConstructors>`, чтобы `Dialog` (и `ActionSheet`) могли регистрировать локальные зависимости в `constructorItems` вместо ручных полей `*Constructor` / `*Instance`.
- **Примечание по `Dialog/properties.json` (`~imagePosition` / `group|adaptive`):** намеренно сохранено без изменений — генератор `dxt-ui` использует этот блок для формирования юниона `adaptiveSm..adaptive2xl` в `D1Dialog/props.ts` (идентично `Modal/properties.json`).
