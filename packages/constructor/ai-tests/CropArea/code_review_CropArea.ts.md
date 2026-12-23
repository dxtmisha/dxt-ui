# Код-ревью: `CropArea.ts`

- **Файл**: [CropArea.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CropArea/CropArea.ts)
- **Сущность**: `CropArea` (главный оркестратор)
- **Зависимости (внутри конструктора)**: `CropAreaCoordinates`, `CropAreaElement`, `CropAreaEmit`, `CropAreaEvents`, `CropAreaPosition`, `CropAreaStyle`, `AriaStaticInclude`, `ModelInclude`

## 1. Executive Summary & Quality Score

- **Оценка**: **`A — 100/100`** (потенциальное улучшение `P3`: отсутствие дефолтного `role` / `aria-label` вынесено как рекомендация в отчёт сущности)
- **Вердикт**: Fast Track на уровне файла (делегирующий оркестратор без дефектов реализации). На уровне сущности см. Freeze Gate в `code_review_CropArea_entity.md`.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Чистый оркестратор на `DesignLogicAbstract`, все 7 зависимостей ленивые и инъекционные через `CropAreaConstructors`. |
| Dependencies & Usages | A | Корректное разделение `import` / `import type`, нет циклических зависимостей, `CropAreaPosition` использует `conditions: () => CropAreaPosition.is(this.props)`. |
| Modernity vs Legacy | A | Строгий TypeScript, `ConstrItems<CropAreaConstructors>`, корректная работа с `DesignLogicAbstract`. |
| Component / Class / Hook Design | A | Порядок членов (`protected override readonly constructorItems` → геттеры `aria`, `binds`, `tag`) соответствует правилам; `aria` инкапсулирован в отдельном геттере. |
| Security | A | Прямых DOM-операций, `v-html`, RegExp или небезопасных URL нет. |
| Accessibility & ARIA | A | Проксирует `AriaStaticInclude.disabled(Boolean(this.props.disabled))`. Дефолтный `role`/`aria-label` не добавлен, т.к. меняет контракт (`CropArea.unit.test.ts`). |
| SSR & Isomorphism | A | Нет обращений к `window`/`document` и глобального состояния. |
| Memory Safety | A | Хранение и очистка lifecycle-зависимостей делегированы `DesignLogicAbstract`. |
| Bugs & Edge Cases | A | `this.props.tag || 'div'` безопасно возвращает `'div'` для пустой строки/`undefined`. |
| Unit Tests | A | Покрыт `CropArea.unit.test.ts` (4/4), `CropArea.test.ts` (7/7), `CropArea.ssr.test.ts` (3/3). |
| Project Rules | A | Двуязычный JSDoc, нет `any`, нет сокращений, `CropAreaConstructors` объявлен в файле оркестратора (исключение правила #26 из `ai-memory.md`). |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

No automated fixes required (code is originally clean).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P3` (`CropArea.ts:116-118`, `get aria()`)**: Возвращает `{}` при `disabled: false` (только `AriaStaticInclude.disabled(...)`). Потребители обязаны вручную передавать `role` и `aria-label` (на демо-странице `17` из `18` экземпляров не имеют `role`, `10` из `18` не имеют `aria-label`). Не исправлялось без согласования, т.к. `CropArea.unit.test.ts:74` фиксирует `expect(instance.aria).toEqual({})`, а добавление локализуемого имени требует нового ключа в `TextInclude` (`textTypes.ts` / `TextIncludeInstance.ts` / `TextInclude.ts`).
