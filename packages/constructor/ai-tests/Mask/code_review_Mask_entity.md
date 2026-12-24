# Полный регресс код-ревью сущности: `Mask` (все 28 файлов)

- **Каталог**: [Mask](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask)
- **UI-компонент**: [D1Mask.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Mask/D1Mask.vue), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Mask/properties.json), [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Mask/styleToken.scss)
- **Связанные доработки i18n / валют**: [replaceCurrencySymbol.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/functional-basic/src/functions/replaceCurrencySymbol.ts) (`100/100 A`), [GeoIntl.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/functional-basic/src/classes/GeoIntl.ts) (`98/100 A`), [currencySymbolList.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/media/src/media/currencySymbolList.ts)
- **Потребители**: `FormattedNumber`, `Input`, `InputPhone`, `InputSocial` (через `MaskInclude` / `Mask`)

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности**: **`A — 99 / 100 (Fast Track)`** *(все **28 из 28 файлов — `A / Fast Track` (`98–100/100`)**, **0 нерешённых `P0` / `P1` / `P2`**; оба ранее замороженных `P1` в [`MaskFormat.ts`](./code_review_MaskFormat.md) и [`MaskValidation.ts`](./code_review_MaskValidation.md) исправлены по подтверждению разработчика).*
- **Реестр**: в [ai-review.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-review.md) зафиксированы все файлы сущности и сам агрегат `src/constructors/Mask`; сводная таблица [00-constructors-dependencies.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/00-constructors-dependencies.md) обновлена (`✅ A — 99/100`, `Оба: ✅`).
- **Связанные проверки** (после последнего редактирования):
  - `npx eslint`: `0` ошибок, `0` предупреждений (`MaskFormat`, `MaskValidation`, обновлённые тесты `Mask` и `Input`, `replaceCurrencySymbol`, `currencySymbolList`).
  - `npx vue-tsc --noEmit -p packages/constructor/tsconfig.json`: exit `0`.
  - `npm run build`: `@dxtmisha/constructor@2.5.0` (`3.77s`) и `@dxtmisha/d1@0.122.0` (`22.98s`) собраны без ошибок.
  - `vitest run`: `Mask` (**30/30** файлов, **409/409** тестов — в т.ч. `MaskFormat.test.ts` **33/33**, `MaskValidation.test.ts` **9/9**, `Mask.test.ts` **27/27**), зависимые конструкторы `FormattedNumber` + `Input` + `InputPhone` + `InputSocial` + `Mask` итого **109/109 файлов, 983/983 тестов** (в т.ч. `Input.test.ts` **13/13**); `@dxtmisha/functional-basic` **231/231** файлов / **4522/4522** тестов (без последующих правок в `functional-basic`).

### Сводная таблица всех 28 пофайловых отчётов

| # | Файл | Оценка | P0 | P1 | P2 | P3 | Статус |
| ---: | --- | :---: | ---: | ---: | ---: | ---: | --- |
| 1 | [Mask.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_Mask.ts.md) | **`A — 99/100`** *(после фиксов)* | 0 | 0 | 0 | 1 | Fast Track |
| 2 | [MaskBuffer.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskBuffer.md) | **`A — 100/100`** | 0 | 0 | 0 | 0 | Fast Track |
| 3 | [MaskCharacter.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskCharacter.md) | **`A — 99/100`** *(после фиксов)* | 0 | 0 | 0 | 1 | Fast Track |
| 4 | [MaskCharacterLength.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskCharacterLength.md) | **`A — 100/100`** | 0 | 0 | 0 | 0 | Fast Track |
| 5 | [MaskControl.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskControl.md) | **`A — 99/100`** *(после фиксов)* | 0 | 0 | 0 | 1 | Fast Track |
| 6 | [MaskData.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskData.md) | **`A — 100/100`** *(после фиксов)* | 0 | 0 | 0 | 0 | Fast Track |
| 7 | [MaskDate.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskDate.md) | **`A — 98/100`** | 0 | 0 | 0 | 2 | Fast Track |
| 8 | [MaskDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskDesign.md) | **`A — 99/100`** *(намеренный `#1`)* | 0 | 0 | 0 | 1 | Fast Track |
| 9 | [MaskEmit.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskEmit.md) | **`A — 98/100`** | 0 | 0 | 0 | 1 | Fast Track |
| 10 | [MaskEvent.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskEvent.md) | **`A — 99/100`** *(после фиксов)* | 0 | 0 | 0 | 1 | Fast Track |
| 11 | [MaskFocus.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskFocus.md) | **`A — 100/100`** | 0 | 0 | 0 | 0 | Fast Track |
| 12 | [MaskFormat.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskFormat.md) | **`A — 100/100`** *(P1/P2/P3 закрыты)* | 0 | 0 | 0 | 0 | Fast Track |
| 13 | [MaskInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskInclude.md) | **`A — 98/100`** *(намеренный `#6`)* | 0 | 0 | 0 | 1 | Fast Track |
| 14 | [MaskItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskItem.md) | **`A — 100/100`** | 0 | 0 | 0 | 0 | Fast Track |
| 15 | [MaskMatch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskMatch.md) | **`A — 98/100`** *(после фиксов)* | 0 | 0 | 0 | 2 | Fast Track |
| 16 | [MaskPattern.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskPattern.md) | **`A — 98/100`** | 0 | 0 | 0 | 2 | Fast Track |
| 17 | [MaskRight.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskRight.md) | **`A — 100/100`** | 0 | 0 | 0 | 0 | Fast Track |
| 18 | [MaskRubber.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskRubber.md) | **`A — 100/100`** | 0 | 0 | 0 | 0 | Fast Track |
| 19 | [MaskRubberItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskRubberItem.md) | **`A — 100/100`** | 0 | 0 | 0 | 0 | Fast Track |
| 20 | [MaskRubberTransition.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskRubberTransition.md) | **`A — 100/100`** | 0 | 0 | 0 | 0 | Fast Track |
| 21 | [MaskScroll.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskScroll.md) | **`A — 100/100`** | 0 | 0 | 0 | 0 | Fast Track |
| 22 | [MaskSelection.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskSelection.md) | **`A — 99/100`** | 0 | 0 | 0 | 1 | Fast Track |
| 23 | [MaskSpecial.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskSpecial.md) | **`A — 99/100`** | 0 | 0 | 0 | 1 | Fast Track |
| 24 | [MaskType.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskType.md) | **`A — 100/100`** | 0 | 0 | 0 | 0 | Fast Track |
| 25 | [MaskValidation.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskValidation.md) | **`A — 100/100`** *(P1/P3 закрыты)* | 0 | 0 | 0 | 1 | Fast Track |
| 26 | [MaskValue.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskValue.md) | **`A — 99/100`** *(после фиксов)* | 0 | 0 | 0 | 1 | Fast Track |
| 27 | [MaskValueBasic.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskValueBasic.md) | **`A — 99/100`** | 0 | 0 | 0 | 1 | Fast Track |
| 28 | [MaskView.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Mask/code_review_MaskView.md) | **`A — 99/100`** | 0 | 0 | 0 | 1 | Fast Track |

## 2. Применённые немедленные исправления (`P1` по согласованию и `P2`)

1. **`MaskFormat.ts` (`getValueStandard()` при `fraction === 0` и `P2` рефакторинг):**
   - Для `currency` (`VND`, `JPY`, `KRW`) и `number-format` при `fraction === 0` возвращается целая строка без `.0` ([MaskFormat.ts:215-217](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskFormat.ts#L215-L217)), сохраняя `-0` / `0` при пустом значении и `-4990.0` для дробных валют; выделены `getIntegerDigits()` и `getNumberForString(includeCurrency)` ([MaskFormat.ts:292-352](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskFormat.ts#L292-L352)).
   - Тесты: [`MaskFormat.test.ts:1,203-233`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskFormat.test.ts#L1-L233), [`Mask.test.ts:890-918`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.test.ts#L890-L918), [`Input.test.ts:860-877`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/__tests__/Input.test.ts#L860-L877).
2. **`MaskValidation.ts` (`isFull: false` в ошибочных ветках `item` и `getValidationCheck()`):**
   - Обе ошибочные ветки (`!check.status` по группе и глобальному `check`) теперь возвращают `isFull: false` ([MaskValidation.ts:38-44,90-97](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskValidation.ts#L38-L97)), исключая утечку неполных или невалидных значений в `v-model` родительского `Input` без стирания ошибочного ввода пользователя (`'02/30/2023'`, `'1BC-123'`, `'bad-'`).
   - Тесты: [`MaskValidation.test.ts:1,154-161,199-205,246-291`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskValidation.test.ts#L1-L291), [`Mask.test.ts:920-974`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.test.ts#L920-L974), [`Input.test.ts:763-878`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/__tests__/Input.test.ts#L763-L878).
3. **`MaskValue.ts` (`valueFinal` + ленивый `infoCache`)**:
   - Исключена утечка служебного маркера `MASK_CHAR_DELETE` (`'~'`) в `valueFinal` ([MaskValue.ts:139-151](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskValue.ts#L139-L151)).
   - Отслеживание `lastDateInfo`/`lastDateMaskKey` перенесено в `computed` `info`, в `getValueCache()` читается `this.info.value`, а `onMounted` регистрирует `watch(this.info, () => undefined, { immediate: true })` ([MaskValue.ts:74-96,207-218](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskValue.ts#L74-L96), тест [Mask.test.ts:766-791](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.test.ts#L766-L791)).
4. **`Mask.ts` (`type` watch, post-flush синхронизация каретки и порядок методов)**:
   - Наблюдатель в `onMounted` отслеживает `() => this.props.type` ([Mask.ts:436-445](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/Mask.ts#L436-L445), тест [Mask.test.ts:815-856](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.test.ts#L815-L856)).
   - Наблюдатель `watch(control.basic, ...)` переведён на `{ flush: 'post' }` с `syncSelection().goSelection(false)` ([Mask.ts:447-455](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/Mask.ts#L447-L455), тест [Mask.test.ts:857-887](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.test.ts#L857-L887)); `updateByLocale` отсортирован по алфавиту ([Mask.ts:471-492](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/Mask.ts#L471-L492)).
5. **`MaskControl.ts` + `MaskData.ts` + `MaskCharacter.ts` + `MaskEvent.ts` + `MaskMatch.ts`**:
   - Выделен `MaskData.syncSelection(force = false)` ([MaskData.ts:390-407](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskData.ts#L390-L407)), вызван в `MaskControl.clear()` ([MaskControl.ts:138](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskControl.ts#L138)), и `MaskCharacter.reset()` дополнен `.setShift(false)` ([MaskCharacter.ts:121](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskCharacter.ts#L121)).
   - В `MaskEvent.ts` добавлены `NON_KEYBOARD_INPUT_TYPES`, `resetKeyState()` и сброс `isKeydown`/`skipChange` в `onKeyup` ([MaskEvent.ts:35-40,134,385-431,478-479](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskEvent.ts#L385-L431)); в `MaskMatch.ts` выделен `resolveMatcher()` ([MaskMatch.ts:118-132](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskMatch.ts#L118-L132)).

## 3. Оставшиеся замечания (`P0`–`P3`) и намеренные исключения

- **Нерешённых `P0` / `P1` / `P2`:** `0`.
- **Намеренно оставлено без изменений (по решениям разработчика):**
  1. **`MaskDesign.tsx:86-99` (`#1`):** `<input type="hidden">` не наследует `disabled` (сохранено намеренно для отправки значения при отключённом видимом поле).
  2. **`MaskInclude.ts:129-136` (`#6`):** `getExtra()` использует `getBind(this.getProps().mask, super.getExtra(), 'mask', true)` (`«кроме п6»`).
- **Незначительные `P3`:**
  - В `MaskValidation.ts:31-46` при одновременной ошибке в нескольких группах возвращается первая невалидная группа (обусловлено одиночным полем `group` в `FieldValidationItem`).
  - Несколько `P3`-наблюдений в смежных классах (`Mask.ts`, `MaskCharacter.ts`, `MaskControl.ts`, `MaskDate.ts`, `MaskEmit.ts`, `MaskEvent.ts`, `MaskMatch.ts`, `MaskPattern.ts`, `MaskSelection.ts`, `MaskSpecial.ts`, `MaskValue.ts`, `MaskValueBasic.ts`, `MaskView.ts`), не блокирующих релиз (`Grade A`).
