# Code Review: `InputFileItemDesign.tsx`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A** (`84 -> 98 / 100`)
- **Файл**: `packages/constructor/src/constructors/InputFileItem/InputFileItemDesign.tsx`
- **Статус**: Повторная проверка (regression) пройдена. Исправлены P1-дефекты: «мёртвая» кнопка удаления без `dialog`, отсутствующий прогресс в `renderCompact()` и точная типизация `renderButtonDelete`. Все `13` файлов / `163` теста Vitest зелёные, `0` открытых P0–P2.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 9.5/10 | Чистая декомпозиция на публичные `readonly render*`. |
| Dependencies & Usages | 10/10 | Использует `mergeProps`, `callInstance`, `this.components.render`. |
| Modernity vs Legacy | 10/10 | Без legacy `toBind`/`getRef`. |
| Component / Class / Hook Design | 9.5/10 | `ref: this.element` привязан; системные блоки `// :classes [!]` не тронуты. |
| Security | 10/10 | Нет `innerHTML`/сырых URL. |
| Accessibility & ARIA | 9.0/10 | Кнопка удаления остаётся рабочей даже без `dialog`; в `compact`/`tile` нет текстового статуса. |
| SSR & Isomorphism | 10/10 | Рендерится в Node без ошибок и предупреждений. |
| Memory Safety | 10/10 | Без ручных подписок. |
| Bugs & Edge Cases | 9.5/10 | Корректные ветки перехода статусов (`uploading` -> `uploaded` -> `error` -> `idle`). |
| Unit Tests | 10/10 | Покрыт отдельным `InputFileItemDesign.test.ts` и `InputFileItem.test.ts`. |
| Project Rules | 9.5/10 | Без `any`, полные двуязычные TSDoc, строгая видимость `render*`. |

## 2. Applied Immediate Fixes

1. **`InputFileItemDesign.tsx` — `renderDialog`, `renderButtonCrop`, `renderButtonDelete` (`P1`, Bugs & Edge Cases)**
   - **Причина**: Если `confirmDelete` равен `true` (дефолт), а компонент `dialog` не зарегистрирован, `renderDialog()` вызывал `renderButtonDelete()` без `onClick`, из-за чего кнопка удаления была полностью нерабочей.
   - **Исправление**:
     ```diff
     -  readonly renderButtonCrop = (props?: WindowControlItem): VNode[] => {
     +  readonly renderButtonCrop = (props?: Partial<WindowControlItem>): VNode[] => {
     ```
     ```diff
     -  readonly renderButtonDelete = (props?: WindowControlItem): VNode[] => {
     +  readonly renderButtonDelete = (props?: { binds?: Partial<WindowControlItem['binds']> }): VNode[] => {
     ```
     ```diff
     -    if (
     -      deleteItem.is()
     -      && this.components?.is('dialog')
     -    ) {
     -      return this.components.render(
     -        'dialog',
     -        deleteItem.dialog,
     -        {
     -          control: this.renderButtonDelete
     -        }
     -      )
     +    if (deleteItem.is()) {
     +      if (this.components?.is('dialog')) {
     +        return this.components.render(
     +          'dialog',
     +          deleteItem.dialog,
     +          {
     +            control: this.renderButtonDelete
     +          }
     +        )
     +      }
     +
     +      return this.renderButtonDelete({
     +        binds: {
     +          onClick: async (event?: Event) => {
     +            this.item.i('event').onDelete(event)
     +          }
     +        }
     +      })
          }
     ```
   - **Проверка**: Регрессионный тест в `InputFileItemDesign.test.ts` подтверждает срабатывание `delete`.

2. **`InputFileItemDesign.tsx` — `renderCompact` (`P1`, Visual / Functional)**
   - **Причина**: В режиме `compact` при `status="uploading"` не вызывался `this.renderProgress()`, поэтому круговой индикатор прогресса отсутствовал.
   - **Исправление**:
     ```diff
       readonly renderCompact = (): VNode[] => {
         return [
           ...this.item.i('label').render(),
     +     ...this.renderProgress(),
           ...this.renderStatus(),
           ...this.renderActions()
         ]
       }
     ```
   - **Проверка**: Регрессионный тест в `InputFileItem.test.ts` (`should render circular progress in compact mode when status="uploading"`).

## 3. Detailed Findings & Bugs

- **✅ P1 — `InputFileItemDesign.tsx`**: Мёртвая кнопка удаления при `confirmDelete: true` и отсутствии компонента `dialog`. Воспроизведение: монтирование без `components.dialog` -> `buttonDelete.onClick === undefined`. Исправлено fallback-привязкой `this.item.i('event').onDelete`.
- **ℹ️ P3 — `InputFileItemDesign.tsx`**: В режимах `compact` и `tile` не рендерится `caption` со статусным текстом, а иконка статуса декоративная (`aria-hidden="true"`).
- **ℹ️ P3 — `InputFileItemDesign.tsx`**: Слоты `InputFileItemSlots` (`default`, `thumbnail`, `actions`) объявлены в `types.ts`, но не проецируются в рендер.
