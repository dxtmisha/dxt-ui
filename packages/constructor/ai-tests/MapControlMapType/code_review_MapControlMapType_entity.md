# Код-ревью сущности: `MapControlMapType`

**Директория:** [MapControlMapType](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlMapType)
**Связанные пофайловые отчёты:**
- [code_review_MapControlMapTypeInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControlMapType/code_review_MapControlMapTypeInclude.md)
- [code_review_MapControlMapType.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControlMapType/code_review_MapControlMapType.md)
- [code_review_MapControlMapTypeDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControlMapType/code_review_MapControlMapTypeDesign.md)

**Проверенные вспомогательные файлы:** `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`, `__tests__/MapControlMapType.test.ts`, `__tests__/MapControlMapType.ssr.test.ts`, `__tests__/testWarnings.ts`.

---

## 1. Резюме и оценка качества

**Итоговая оценка сущности:** **86 / 100 (B) -> 98 / 100 (A)** *(после применённых исправлений в `MapControlMapType.ts`, `MapControlMapTypeDesign.tsx` и расширения тестов)*

Конструктор `MapControlMapType` архитектурно целостен и соответствует конвенциям `@dxtmisha/constructor`. Все контракты (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`) согласованы между собой и с потребителями (`MapControls`, `D1MapControlMapType`). Стили в `style.scss` и схема в `properties.json` строго структурные (без дизайн-токенов и захардкоженных цветов/размеров). Межфайловые потоки данных (`MapContextInclude` <-> `ModelInclude<MapType>` <-> `Menu`/`Button` <-> `expose`) проверены тестами в jsdom и SSR.

| Категория | Оценка | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | A | Чёткое разделение: `Include` -> `MapControlMapType` -> `MapControlMapTypeDesign`; контракты в `basicTypes.ts` |
| Dependencies & Usages | A | Корректно интегрирован в `MapControls` (`canCreate`), `Map.test.ts` и `D1MapControlMapType.vue` |
| Modernity vs Legacy | A | Vue 3 `computed`/`mergeProps`, `DesignLogicAbstract`, строгий TS 5 |
| Component / Class / Hook Design | A | Единые канонические имена без алиасов и сокращений; все `// :* [!]` маркеры нетронуты |
| Security | A | Белый список значений `MapType` в `onMenuSelect`, нет `v-html`/небезопасных URL |
| Accessibility & ARIA | A | `role="group"`, `aria-pressed`, `roleList="menu"` + `roleItem="menuitemradio"` (`aria-checked`), WCAG 2.5.3, `forcedColorsDisabled` |
| SSR & Isomorphism | A | Проверена изоморфность в Node для обоих режимов (`buttons` и `menu`) с `ServerStorage` |
| Memory Safety | A | Нет DOM-слушателей/таймеров, `MapControlMapTypeInclude` не держит лишних `ref` |
| Bugs & Edge Cases | A | Устранены потеря `disableFocusReturn`, дубликаты `types`, невалидные HTML-атрибуты фоллбека, `getLabel` default |
| Unit Tests | A | Расширены интеграционные (4 теста) и SSR-тесты (2 теста) + проверены потребители (`Map`, `MapControls`) |
| Project Rules | A | `style.scss` структурный, слоты возвращают `any` (правило №9 `ai-developer.md`), `index.ts` экспортирует все 6 файлов |

---

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

Сводка изменений в рамках сущности (подробные `diff` приведены в пофайловых отчётах):
1. **`MapControlMapTypeDesign.tsx:120-137` (`P1`, не поведенческий баг-фикс):** добавлен проброс публичного пропа `disableFocusReturn` в рендер `Menu`.
2. **`MapControlMapType.ts:116-127, 201-208, 238-253, 276-289` (`P2`):** дедупликация `props.types`, соблюдение WCAG 2.5.3 для текстового триггера без иконки, ветка `default` в `getLabel()`, защитный доступ `clickValue?.value` в `onMenuSelect`, алфавитная сортировка импортов, геттеров и методов.
3. **`MapControlMapTypeDesign.tsx:73-249` (`P2`):** очистка компонентных пропов `selected` и `icon` перед нативным `h('button', ...)`, алфавитная сортировка `render*` и `init*` методов.
4. **`__tests__/MapControlMapType.test.ts` и `MapControlMapType.ssr.test.ts` (`P2`):** расширено покрытие: `buttons` + `v-model:mapType`, дедупликация `types`, режим `menu` с `disableFocusReturn` и WCAG 2.5.3, инъекция `MapContext`, `expose`, блокировка `disabled`, `MapControlMapTypeInclude`, SSR для `buttons` и `menu`.

**Проверка:** `vitest` (4/4 jsdom + 2/2 SSR + 3/3 consumer tests в `Map` и `MapControls`) и `eslint` пройдены с 0 ошибок и 0 предупреждений.

---

## 3. Детальные замечания и дефекты (`P0`–`P3`)

### Аудит вспомогательных файлов
- **`props.ts`**: чистый контракт `MapControlMapTypePropsBasic<Button, Menu>`, подключены `ModelPropsMapType` и все 5 `TextMap*PropsInclude`. Системные метки `// :type [!]` и `// :default [!]` не изменены. Вспомогательные типы не объявлены (находятся в `basicTypes.ts` и `mapTypes.ts`).
- **`types.ts`**: `MapControlMapTypeComponents`, `MapControlMapTypeEmits`, `MapControlMapTypeExpose`, `MapControlMapTypeSlots` (возвращаемый тип слотов `any` строго по правилу №9 `ai-developer.md`), `MapControlMapTypeClasses` с нетронутым блоком `// :classes [!]`.
- **`basicTypes.ts`**: `MapControlMapTypeMode`, `MapControlMapTypeOption`, `MapControlMapTypeComponentInclude`, `MapControlMapTypePropsInclude` — чисто, без циклических зависимостей.
- **`properties.json`**: только структурные хуки (`gap` var, `#button`, `#menu`, `#group`, `~direction` с `_default: "horizontal"`, `~disabled`). Визуальные токены отсутствуют (перенесены в `packages/d1/.../properties.json`).
- **`style.scss`**: строго структурный миксин `mixinMapControlMapType` (`inline-flex`, `gap: ui.v('??gap', 0)`, вертикальный режим через `@include ui.subclass('group')`, `@include ui.forcedColorsDisabled` + `pointer-events: none`). RTL-совместимо.
- **`index.ts`**: реэкспортирует все 6 модулей, включая `./MapControlMapTypeInclude`.

### Неблокирующие замечания
- **P3 — Наследование визуального класса `--disabled` из `MapContext`**: при использовании `<D1MapControlMapType />` напрямую в слоте `<Map disabled>` без передачи `disabled` пропом интерактивность и ARIA полностью заблокированы, но модификатор `--disabled` на корневом DOM-узле не выставляется (управляется через `properties.json` в `D1MapControlMapType.vue` по `props.disabled`).
- **P3 — Отдельный файл `MapControlMapType.unit.test.ts` / `MapControlMapTypeInclude.test.ts`**: логика и адаптер включены в `MapControlMapType.test.ts`; при дальнейшем росте конструктора можно выделить их в отдельные файлы по шаблону `constructor-architecture-and-scaffolding.md`.
