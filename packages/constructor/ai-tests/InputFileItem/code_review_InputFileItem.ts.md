# Code Review: `InputFileItem.ts`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A** (`64 -> 96 / 100`)
- **Файл**: `packages/constructor/src/constructors/InputFileItem/InputFileItem.ts`
- **Статус**: Все подтверждённые дефекты P1/P2 устранены в коде; 0 нерешённых P0–P2; `13` файлов / `161` тест зелёные, `0` предупреждений и ошибок ESLint.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 9.5/10 | Оркестратор переведён на ленивые фабрики `() => this.i(...)`; удалён мёртвый ключ `enabled`. |
| Dependencies & Usages | 10/10 | Все зависимости отсортированы по алфавиту, без циклических импортов; DI-переопределения сохранены. |
| Modernity vs Legacy | 9.5/10 | `DesignLogicAbstract`, `ConstrItems`, `callInstance`, без legacy-обёрток. |
| Component / Class / Hook Design | 9.5/10 | Чистый публичный API (`aria`, `classes`, `expose`), без прокси-геттеров и пустых заглушек. |
| Security | 10/10 | Небезопасных операций, `innerHTML` или динамических `RegExp` нет. |
| Accessibility & ARIA | 9.5/10 | `aria-disabled` (только при `true`), `aria-busy`, `alt` передаётся в `image` и `imageCrop`. |
| SSR & Isomorphism | 10/10 | Прямого обращения к DOM/window нет; SSR-тесты проходят в `node`-окружении. |
| Memory Safety | 10/10 | Жизненный цикл подклассов делегирован `DesignLogicAbstract`. |
| Bugs & Edge Cases | 9.5/10 | Исправлены 3 P1-бага: `imageCrop.value`, `image` `extra.coordinator`, `progress.loading`. |
| Unit Tests | 10/10 | Покрыты ленивость, DI, регрессии `imageCrop`/`image`/`progress`, `aria`, `expose`, lifecycle. |
| Project Rules | 9.5/10 | Убраны eager-вызовы `this.i(...)` в `parameters`, канонический порядок аргументов `progressValue`. |

## 2. Applied Immediate Fixes

1. **`InputFileItem.ts` — `imageCrop` (`P1`, Bugs & Edge Cases)**
   - **Причина**: Передавался `coordinator` вместо `value`; `ImageCropPropsBasic` принимает `value`/`modelValue`, поэтому сохранённые координаты кадрирования терялись при открытии диалога. Также не передавались `alt` и `disabled`.
   - **Исправление**:
     ```diff
     -          coordinator: this.i('crop').coordinator,
     -          image: this.i('file').imageOriginal,
     -          onResize: this.i('crop').onResize
     +          value: this.i('crop').coordinator,
     +          image: this.i('file').imageOriginal,
     +          alt: this.i('file').name,
     +          disabled: this.props.disabled,
     +          onResize: this.i('crop').onResize
     ```
   - **Проверка**: Регрессионные тесты в `InputFileItem.unit.test.ts` и `InputFileItem.test.ts` прошли.

2. **`InputFileItem.ts` — `image` (`P1`, Bugs & Edge Cases)**
   - **Причина**: `coordinator` передавался в первом аргументе (`props` для `ImageInclude`), который `ImageInclude` игнорирует (`toBinds()` читает только `image`, `imageAttrs` и `extra`). Также лишний spread `...this.props` копировал несвязанные поля.
   - **Исправление**:
     ```diff
     -        () => ({
     -          ...this.props,
     -          image: this.i('file').image,
     -          coordinator: this.i('crop').coordinator
     -        }),
     +        () => ({
     +          image: this.i('file').image,
     +          imageAttrs: this.props.imageAttrs
     +        }),
              this.naming,
              this.components,
              undefined,
              () => ({
     -          alt: this.i('file').name
     +          alt: this.i('file').name,
     +          coordinator: this.i('crop').coordinator
              })
     ```
   - **Проверка**: Подтверждено в `InputFileItem.unit.test.ts` (`imageBinds.coordinator`) и `InputFileItem.test.ts` (`data-coordinator`).

3. **`InputFileItem.ts` — `progress` (`P1`, Bugs & Edge Cases)**
   - **Причина**: В Vue optional boolean-проп `loading` по умолчанию равен `false`, из-за чего `this.props.loading ?? this.i('status').isUploading()` возвращало `false` при `status="uploading"`, и прогресс-бар не рендерился. Spread `...this.props` также протаскивал `value: FieldFileValue`.
   - **Исправление**:
     ```diff
     -        () => ({
     -          ...this.props,
     -          loading: this.props.loading ?? this.i('status').isUploading()
     -        }),
     +        () => ({
     +          loading: this.props.loading || this.i('status').isUploading()
     +        }),
     ```
   - **Проверка**: Подтверждено в `InputFileItem.unit.test.ts`, `InputFileItem.test.ts` и `InputFileItem.ssr.test.ts`.

4. **`InputFileItem.ts` — мёртвый `enabled`, eager-вызовы и порядок параметров (`P2`, Architecture / Project Rules)**
   - **Причина**: Запись `enabled: EnabledInclude` нигде не использовалась; в `parameters` передавались готовые экземпляры `this.i(...)` вместо фабрик `() => this.i(...)`; порядок аргументов `progressValue` не соответствовал алфавитному (`appearance`, `file`, `status`).
   - **Исправление**: Удалены импорт `EnabledInclude`, поле `enabled` из `InputFileItemConstructors` и запись из `constructorItems`; все зависимости переведены на `() => this.i(...)`; параметры `progressValue` отсортированы по алфавиту.
   - **Проверка**: `npx vitest run src/constructors/InputFileItem` (13/13, 161/161) и `npx eslint --fix` прошли без ошибок.

## 3. Detailed Findings & Bugs

- **✅ P1 — `InputFileItem.ts`: потеря координат в `imageCrop` (`coordinator` вместо `value`)**. Воспроизведение: `value: { name: 'photo.png', crop: [10, 20, 15, 25] }` -> `ImageCropInclude.binds.value` содержал `coordinator`, а `value` был `undefined` -> `CropArea` сбрасывался. Исправлено на `value: this.i('crop').coordinator`.
- **✅ P1 — `InputFileItem.ts`: потеря `coordinator` для миниатюры `image`**. Воспроизведение: `ImageInclude` отбрасывал поля из 1-го аргумента кроме `image`/`imageAttrs` -> `image.binds.value.coordinator` был `undefined`. Перенесено в 5-й аргумент (`extra`).
- **✅ P1 — `InputFileItem.ts`: отсутствие прогресс-бара при `status="uploading"` и `loading=false`**. Воспроизведение: Vue приводил не заданный `loading` к `false` -> `false ?? true === false` -> `ProgressInclude.is === false`. Исправлено на `||`.
- **✅ P2 — `InputFileItem.ts`: мёртвый `enabled` (`EnabledInclude`), eager `this.i(...)` в `parameters` и неалфавитный порядок аргументов `progressValue`**. Исправлено.
- **ℹ️ P3 — `InputFileItem.ts`: `iconStatus` передаёт объект `icon` с полями `success`/`error`**. Опирается на D1-расширения `IconProps` (`success`/`error`); в базовом `IconPropsBasic` этих полей нет, но в D1 контракт валиден и работает.
