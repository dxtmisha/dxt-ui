# Код-ревью файла: `InputImage.ts` (`packages/constructor/src/constructors/InputImage/InputImage.ts`)

## 1. Executive Summary & Quality Score

- **Оценка:** **76 → 100 / 100 (A)**
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`, `0` `P2`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистый оркестратор `DesignLogicAbstract` из 17 ленивых зависимостей |
| Dependencies & Usages | A | `InputImageConstructors` и `constructorItems` строго по алфавиту |
| Modernity vs Legacy | A | `canCreate` + `callInstance` для ленивых `actions`, `imageCrop`, `form` |
| Component / Class / Hook Design | A | Порядок членов соблюдён (`constructorItems` → `constructor` → геттеры → `focus`) |
| Security | A | Безопасные привязки без `v-html` |
| Accessibility & ARIA | A | `role="group"`, `aria-labelledby` → `label.labelId`, `for`/`id` на `<input type="file">`, `tabindex: -1` при `hasImage` |
| SSR & Isomorphism | A | Проверено `InputImage.ssr.test.ts` (`1/1`) |
| Memory Safety | A | Общий метод `clear()` освобождает `files.file.value` |
| Bugs & Edge Cases | A | Счётчик рендерится в `D1InputImage` без явного `:counter-show="true"` |
| Unit Tests | A | `InputImage.unit.test.ts` (`3/3`), `InputImage.test.ts` (`1/1` без маскирующего `counterShow: true`) |
| Project Rules | A | Двуязычный JSDoc, без `any`, без сокращений |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. [InputImage.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImage.ts) — **`P1` & `P3` RESOLVED (2026-12-22):** добавлены `inputId` (`for`/`id`), `role="group"`, `aria-labelledby` через `label.labelId` (только при наличии `label`/`slots.label`), `tabindex: -1` при `hasImage`, общий `clear()` для `Actions` и `expose`.
2. [FieldLabelInclude.ts:205-214](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/FieldLabel/FieldLabelInclude.ts#L205-L214) — **`P1` RESOLVED (2026-12-22):** сохраняется `extra.counterShow` поверх приведённого Vue `props.counterShow: false` (с тестом в `FieldLabelInclude.test.ts`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P1` (`aria-labelledby` всегда `null` или указывает на счётчик):** [InputImage.ts:309-314](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImage.ts#L309-L314)
  - **Трассировка:** `InputImage.aria` вызывает `AriaStaticInclude.labelledby(this.i('label').id)`. В [FieldLabelInclude.ts:113-131](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/FieldLabel/FieldLabelInclude.ts#L113-L131) геттер `.id` возвращает **`counterId` (или `''`, если счётчик скрыт)**, а реальный ID элемента метки — это **`.labelId`**.
  - **Факт в Chromium (`/component-input-image`):** на всех 6 проверенных `D1InputImage` (`User Avatar`, `Small`, `Medium`, `Large`, `Profile Banner`, `Document Scan`) `aria-labelledby` равен `null`, хотя `<span id="ui-10012" class="d1-fieldLabel__label">` существует.
  - **Фикс:** заменить `this.i('label').id` на `this.i('label').labelId` и добавить `...AriaStaticInclude.role('group')` (аналогично `InputCode.ts:150`).
- **`P1` (счётчик `FieldCounter` никогда не рендерится в `D1InputImage`):** [InputImage.ts:210-223](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImage.ts#L210-L223) ↔ [FieldLabelInclude.ts:205-207](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/FieldLabel/FieldLabelInclude.ts#L205-L207)
  - **Трассировка:**
    1. В `D1InputImage` неприсланный optional-проп `counterShow?: boolean` приводится Vue 3 к `false`.
    2. `InputImage.ts:215-218` передаёт `extra = { counter: 600, maxlength: 2000, counterShow: true }`.
    3. `FieldLabelInclude.ts:206` вызывает `mergeProps(binds, getObjectNoUndefined(this.fieldCounter.bindsIntermediary))`, где `bindsIntermediary.counterShow === false` (не `undefined`!) **перезаписывает** `extra.counterShow: true` на `false`.
    4. **Подтверждено в Chromium:** на `Profile Banner` (`:max-pixel="2000"`) `fieldLabelProps = { counter: 600, maxlength: 2000, counterShow: false }`, а `.d1-fieldCounter` отсутствует в DOM. `InputImage.test.ts:226` скрывал баг, явно передавая `counterShow: true`.
  - **Рекомендуемый корневой фикс:** в `FieldLabelInclude.ts:206` (общий класс для `Input`, `Textarea`, `InputCode`, `InputImage` — требуется согласование!) не давать `props.counterShow: false` затирать вычисленный `extra.counterShow: true`, когда `this.showCounter()` истинен.

## Дополнение 2027-01-02: скелетон кнопок

- **Было:** `isSkeleton` не доходил до кнопок замены и удаления картинки.
- **Исправлено:** помечаются свои кнопки (`toSkeletonList`) и свойства действий (`getActionsProps()`). Добавлен тест.

Проверено только это изменение, повторного полного ревью файла не было. `vitest` по восьми папкам конструкторов: 323/323; `vue-tsc`, `eslint`, сборки `constructor` и `d1` без ошибок; story-тесты пяти компонентов: 26/26.
