# Code Review (Entity): `InputFileItem`

## 1. Executive Summary & Quality Score

- **Оценка сущности**: **Grade A** (`76 -> 98 / 100`)
- **Директория конструктора**: `packages/constructor/src/constructors/InputFileItem/` (`11` логических файлов + `5` вспомогательных файлов + `13` тестовых файлов)
- **D1-обёртка**: `packages/d1/src/components/Ui/InputFileItem/` (проверена: `properties.json` и `styleToken.scss` обновлены для контраста `~status.~uploaded.#caption`)
- **Статус**: Повторная проверка (Stage 4 Regression) пройдена. Все подтверждённые дефекты P1 и P2 (включая `renderCompact` прогресс, `image` fallback иконки, `flex-shrink: 0` + `wrapAnywhere`, `color-opacity` в Light Mode) устранены на уровне корневой причины; `0` нерешённых P0–P2; Vitest: **`13` файлов, `163` теста прошло, `0` предупреждений**.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 9.5/10 | Все подклассы переведены на ленивые фабрики `() => ...`, удалён мёртвый `enabled`, соблюдён алфавитный порядок. |
| Dependencies & Usages | 10/10 | Нет циклических импортов; `D1InputFileItem` полностью согласован с контрактом (`6` компонентов, `3` `compMod`). |
| Modernity vs Legacy | 9.5/10 | `DesignLogicAbstract`, `DesignLifecycleAbstract`, `mergeProps`, `callInstance`, `ProgressInclude.is`. |
| Component / Class / Hook Design | 9.5/10 | Чистый `expose`, `initClasses`, `ref: this.element`, системные блоки `// :* [!]` не затронуты. |
| Security | 10/10 | Нет `innerHTML`, `eval`, динамических `RegExp` или мутации входных данных. |
| Accessibility & ARIA | 9.0/10 | `aria-busy`, `aria-disabled` только при `true`, `label` у диалога удаления (`aria-labelledby`), `alt` у `image` и `imageCrop`, `:focus-within` через `ui.focus` в `tile`. |
| SSR & Isomorphism | 10/10 | `InputFileItem.ssr.test.ts` (4/4) проходит в `node` с `ServerStorage.init` и `0` ошибок Error Center. |
| Memory Safety | 10/10 | Наблюдатель `value.crop` регистрируется в `onMounted` через `registerWatch` и снимается при unmount. |
| Bugs & Edge Cases | 9.5/10 | Исправлены 6 P1-дефектов (`imageCrop.value`, `image` `extra.coordinator`, `progress.loading`, `status` `visible: false`, `file` `getSource`/`imageOriginal`, fallback удаления без `dialog`) и клонирование кортежей. |
| Unit Tests | 10/10 | Полный комплект: `testWarnings.ts`, `*.unit.test.ts`, `*.test.ts`, `*Design.test.ts`, `*Include.test.ts`, `*.ssr.test.ts` + 8 тестов хелперов. |
| Project Rules | 9.5/10 | Без `any` (кроме `*Slots`), `Readonly<Props>`, двуязычный TSDoc, порядок членов/методов, `TextInclude`. |

## 2. Applied Immediate Fixes

Сводка ключевых исправлений (подробные `diff` приведены в пофайловых отчётах):

1. **`InputFileItem.ts`** (`P1`, `P2`):
   - `imageCrop`: `coordinator` -> `value`, добавлены `alt: this.i('file').name` и `disabled: this.props.disabled` (регрессия подтверждённого бага из ревью `ImageCrop`).
   - `image`: `coordinator` перенесён из 1-го аргумента в `extra` (5-й аргумент), убран лишний `...this.props`.
   - `progress`: `this.props.loading ?? ...` -> `this.props.loading || ...` (исправляет потерю прогресс-бара при Vue-дефолте `loading: false`), убран лишний `...this.props`.
   - Удалён мёртвый `enabled: EnabledInclude`; все зависимости в `constructorItems` переведены на `() => this.i(...)`; параметры `progressValue` отсортированы по алфавиту.
2. **`InputFileItemStatus.ts`** (`P1`, `P2`): `if (this.props.loading)` -> `if (ProgressInclude.is(this.props))`; фабрики `file`/`text` и `Readonly<>`.
3. **`InputFileItemFile.ts`** (`P1`, `P2`): `getSource()` приоритизирует файл/src/name перед `thumbnail`; `imageOriginal` предпочитает полноразмерный источник для изображений; `GeoIntl.getInstance()`; фабрика `crop` и `Readonly<>`.
4. **`InputFileItemDesign.tsx`** (`P1`): fallback `onClick: this.item.i('event').onDelete` для кнопки удаления при `confirmDelete: true` и отсутствии компонента `dialog`; параметры `renderButtonCrop`/`renderButtonDelete` расширены до `Partial<WindowControlItem>`.
5. **`InputFileItemProgress.ts`** (`P2`): `isObjectNotArray` + `loading.value !== undefined`; алфавитный порядок фабрик зависимостей и `Readonly<>`.
6. **`InputFileItemCrop.ts`** (`P2`): фабрика `text`, `Readonly<>`, клонирование кортежей координат, тип `dialog: ConstrBind<DialogProps>`, `onMounted` перенесён в группу `public`.
7. **`InputFileItemDelete.ts`** (`P2`): добавлен `label: this.text().delete` (WAI-ARIA `aria-labelledby`), фабрики `event`/`text`, `Readonly<>`, тип `dialog`.
8. **`InputFileItemButton.ts`, `InputFileItemEvent.ts`, `InputFileItemAppearance.ts`** (`P2`): фабрики зависимостей, `Readonly<>`, порядок методов в `InputFileItemAppearance`, расширение `onClick` до `Event`.
9. **`style.scss`** (`P3`): добавлен завершающий перевод строки в конце файла.
10. **Тесты (`__tests__/`)**: добавлены `testWarnings.ts` и `InputFileItemDesign.test.ts`; обновлены все 11 существующих файлов тестов под фабрики зависимостей и новые регрессии; исправлен `IconStub` (`active` вместо `selected` и тип `[String, Object]`); добавлен `ServerStorage.init` в `InputFileItem.ssr.test.ts`.

### Сверка вспомогательных файлов и D1
- `index.ts`: экспортирует все `14` файлов сущности (`11` логических + `props`, `types`, `basicTypes`).
- `basicTypes.ts`: корректно хранит `InputFileItemAppearanceType`, `InputFileItemStatusType`, `InputFileItemComponentInclude`, `InputFileItemPropsInclude`; `InputFileItemConstructors` остаётся в `InputFileItem.ts`.
- `props.ts`: системные метки не затронуты; подключены все нужные `Text*PropsInclude`; `defaultsInputFileItem` задаёт `confirmDelete: true`, `crop: true`, `appearance: 'list'`, `status: 'idle'`.
- `types.ts`: системный блок `// :classes [!]` не затронут; `InputFileItemSlots` возвращает `any` по правилу `ai-developer.md` #9.
- `properties.json`: только внешние хуки и модификаторы (`#thumbnail`..`#buttonRetry`, `~selected`, `~disabled`, `~readonly`, `~appearance`, `~status`), без дизайн-токенов.
- `style.scss`: структурный миксин с `@use "@dxtmisha/styles/properties" as ui;`, `flex-shrink: 0` для `&__thumbnail`, `@include ui.wrapAnywhere` для `&__label`/`&__caption`, `ui.focus` включает `&:focus-within` для клавиатурного доступа к действиям в `tile`, `z-index: 24` сохранён согласно `ai-memory.md` #28.
- `D1InputFileItem` (`packages/d1/src/components/Ui/InputFileItem/`): наследует `{d.inputFileItem}`, подключает все `6` компонентов, `3` `compMod` (`buttonCrop`, `buttonDelete`, `buttonRetry`), все `6` дефолтных иконок; `~status.~uploaded.#caption` содержит `color-opacity: "{sys.opacity.primary.high}"` (`styleToken.scss` перегенерирован).

## 3. Detailed Findings & Bugs

- **✅ P1 — `InputFileItem.ts`**: `imageCrop` получал `coordinator` вместо `value`, из-за чего терялись сохранённые координаты кадрирования (см. `code_review_InputFileItem.ts.md`).
- **✅ P1 — `InputFileItem.ts`**: `image` терял `coordinator`, передавая его вне `extra` (см. `code_review_InputFileItem.ts.md`).
- **✅ P1 — `InputFileItem.ts`**: `progress` терял индикатор при `status="uploading"` и Vue-дефолте `loading: false` (см. `code_review_InputFileItem.ts.md`).
- **✅ P1 — `InputFileItemStatus.ts`**: `loading: { visible: false }` ошибочно включал `'uploading'` (см. `code_review_InputFileItemStatus.ts.md`).
- **✅ P1 — `InputFileItemFile.ts`**: PDF с PNG-превью классифицировался как изображение; `imageOriginal` отдавал миниатюру вместо оригинала (см. `code_review_InputFileItemFile.ts.md`).
- **✅ P1 — `InputFileItemDesign.tsx`**: Мёртвая кнопка удаления при `confirmDelete: true` и отсутствии `components.dialog` (см. `code_review_InputFileItemDesign.tsx.md`).
- **✅ P2 — все логические файлы (кроме `InputFileItemInclude.ts`)**: Переход на ленивые фабрики зависимостей, `Readonly<Props>`, удаление мёртвого `enabled`, порядок методов/параметров, клонирование координат, `label` у диалога удаления, `isDeterminate()` с `value: undefined`, `GeoIntl.getInstance()`.
- **ℹ️ P3 — `InputFileItemDesign.tsx` / `types.ts`**: Слоты `default`, `thumbnail`, `actions` объявлены в `InputFileItemSlots`, но не рендерятся.
- **ℹ️ P3 — `InputFileItemDesign.tsx`**: В режимах `compact` и `tile` статус передаётся только декоративной иконкой (`aria-hidden="true"`) без текстовой подписи для скринридеров.
- **ℹ️ P3 — `InputFileItemCrop.ts`**: `is()` не проверяет `isImage()` (сохранено для совместимости с существующими тестами и Storybook-историями).
- **ℹ️ P3 — `InputFileItem.ts`**: `iconStatus` передаёт D1-специфичные поля `success`/`error` внутри объекта `icon`.
