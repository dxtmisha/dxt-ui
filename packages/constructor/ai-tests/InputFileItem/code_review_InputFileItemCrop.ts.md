# Code Review: `InputFileItemCrop.ts`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A** (`82 -> 97 / 100`)
- **Файл**: `packages/constructor/src/constructors/InputFileItem/InputFileItemCrop.ts`
- **Статус**: Все P2-дефекты устранены (фабрика `text`, `Readonly<Props>`, клонирование кортежей, порядок методов, точный тип `dialog`); `InputFileItemCrop.test.ts` (12/12) зелёный.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 9.5/10 | `DesignLifecycleAbstract`, `watch` строго внутри `onMounted` через `registerWatch`. |
| Dependencies & Usages | 10/10 | Ленивая фабрика `() => TextInclude`. |
| Modernity vs Legacy | 10/10 | Современный Vue/TS. |
| Component / Class / Hook Design | 10/10 | `public` (`coordinator`, `dialog`, `is`, `onMounted`, `onResize`) -> `protected`. |
| Security | 10/10 | Без уязвимостей. |
| Accessibility & ARIA | 9.5/10 | Диалог получает локализованный `label: this.text().crop` и `closeButton: true`. |
| SSR & Isomorphism | 10/10 | `onMounted` не выполняется на сервере. |
| Memory Safety | 10/10 | `stopWatch()` + `registerWatch()` корректно очищают наблюдатель. |
| Bugs & Edge Cases | 9.5/10 | Кортежи `[top, right, bottom, left]` клонируются, внешние мутации не портят состояние. |
| Unit Tests | 9.5/10 | Добавлен тест на защиту от внешней мутации кортежа + `testWarnings`. |
| Project Rules | 9.5/10 | Соблюдён порядок членов и методов, двуязычный TSDoc. |

## 2. Applied Immediate Fixes

1. **`InputFileItemCrop.ts` (`P2`, Architecture / Project Rules / Bugs & Edge Cases)**
   - **Причина**: Raw-экземпляр `text: TextInclude`, отсутствие `Readonly<>`, избыточный `| undefined` у возвращаемого типа `dialog`, `onMounted` находился среди `protected`-методов, а координаты хранились по общей ссылке без копирования.
   - **Исправление**:
     - Переведено на `props: Readonly<InputFileItemPropsBasic>` и `text: () => TextInclude`.
     - Тип `get dialog()` уточнён до `ConstrBind<DialogProps>`.
     - `override readonly onMounted` перенесён в группу публичных методов (до `protected`).
     - Во всех точках записи координат (`updateCoordinator`, `onResize`, `reset`, `onSave`) добавлено поверхностное копирование `[...crop]`.
   - **Проверка**: `InputFileItemCrop.test.ts` (12/12) прошёл с 0 предупреждений.

## 3. Detailed Findings & Bugs

- **✅ P2 — `InputFileItemCrop.ts`**: Прямой экземпляр `TextInclude` вместо фабрики, отсутствие `Readonly<>`, неточный return type `dialog`, нарушение порядка `onMounted`, общая мутируемая ссылка на массив координат. Исправлено.
- **ℹ️ P3 — `InputFileItemCrop.ts`**: `is()` возвращает `Boolean(this.props.crop)` без проверки `isImage()`. Поведение намеренно сохранено, так как покрыто текущими тестами (`InputFileItemCrop.test.ts`, `InputFileItem.test.ts`) и историей `D1InputFileItem.stories.ts`, где `:crop="true"` используется на PDF.
