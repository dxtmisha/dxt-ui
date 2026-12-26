# Code Review: `Table.ts`

- **Файл:** [Table.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/Table.ts)
- **Сущность:** `Table` (`DesignLogicAbstract` оркестратор)

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A (`98 / 100`)** (без изменений исходного файла — критических и `P2`-дефектов в `Table.ts` не обнаружено).
- **Сводка проверок:** Vitest (`src/constructors/Table/`): **`7` файлов, `67` тестов пройдено, `0` предупреждений/ошибок** ✅; `TableFlex`: **`4` файла, `18` тестов пройдено** ✅.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистый `DesignLogicAbstract`-оркестратор с ленивой инстанциацией, `canCreate` и полиморфными `tag*`/`binds*` для `TableFlex`. |
| Dependencies & Usages | A (98) | Ключи `TableConstructors` и `constructorItems` отсортированы строго по алфавиту, без суффикса `Constructor`; `<Name>Constructors` объявлен в `Table.ts`. |
| Modernity vs Legacy | A (100) | `shallowRef`, `ConstrItems`, `/*` чистые фабрики-геттеры `() => this.i(...)` / `() => this.callInstanceArray(...)`. |
| Component / Class / Hook Design | A (100) | Порядок членов и геттеров (`headerElement` → `constructorItems` → `constructor` → алфавитные `binds*`/`tag*`) строго соблюдён. |
| Security | A (100) | Нет небезопасных DOM-операций, `v-html`, ReDoS и прототипных записей. |
| Accessibility & ARIA | A (100) | Семантические теги по умолчанию (`table`, `caption`, `colgroup`, `col`, `thead`, `tbody`, `tfoot`). |
| SSR & Isomorphism | A (100) | Без прямых обращений к `window`/`document`; `sticky` и `stickyRows` запускаются через `conditions` только при монтировании. |
| Memory Safety | A (100) | Подконтрольный жизненный цикл всех подклассов через `DesignLogicAbstract`. |
| Bugs & Edge Cases | A (95) | Немедленная инициализация `this.i('sort')` необходима для `provide()` внутри `setup()`. Внешняя проблема с `lazy`/`defaultHeight` передана в `shared_fixes_needed` (см. секцию 3). |
| Unit Tests | A (100) | В `Table.unit.test.ts` расширен тест DI-переопределений до всех `8` записей `TableConstructors` (добавлен `stickyRows`) и проверен `defaultsTable`. |
| Project Rules | A (98) | Ноль `any`, ноль сокращений, двуязычный TSDoc, чистые геттер-фабрики без прокси-геттеров. |

## 2. Applied Immediate Fixes

No automated fixes required (code is originally clean). В тестах [Table.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/__tests__/Table.unit.test.ts) расширена проверка DI-переопределений с `7` до всех `8` ключей `TableConstructors` (включая `stickyRows`) и добавлена проверка отсутствия `lazy` в `defaultsTable`.

## 3. Detailed Findings & Bugs

1. **`P3` (Cross-package / Deferred в `shared_fixes_needed` — `Table.ts:132-141`):** `TableRecordInclude` безусловно прокидывает `lazy` и `defaultHeight` в `tableRecord`, хотя обычный `TableRecord` их не объявляет. Внутри `Table.ts` вырезание этих пропсов сломало бы наследника `TableFlex`, поэтому корень проблемы вынесен в `shared_fixes_needed` (`TableRecordInclude` / `TableFlexRecordInclude`); дефолт `lazy: true` удалён в [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/props.ts).
2. **`P3` (Minor / Duplication — `Table.ts:107-121`):** Объект `{ stickyScrollBottom: this.props.stickyScrollBottom, stickyEnable: Boolean(this.props.headerTop) }` собирается дважды (в `conditions` и `parameters`). Оставлен без лишней абстракции для компактности.
3. **`P3` (Extension points — `Table.ts:185-204`):** Пустые геттеры `get binds()` и `get bindsSection()` сохранены намеренно как полиморфные точки расширения для `TableFlex`, вызывающего `super.binds` / `super.bindsSection`.
