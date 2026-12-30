# Код-ревью: `Steps.ts`

## 1. Итоговая сводка и оценка качества

- **Оценка**: **A (97/100) -> A (99/100)**
- **Файл**: [Steps.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/Steps.ts)
- **Назначение**: Основной оркестратор логики компонента `Steps` на базе `DesignLogicAbstract` — координация `EnabledInclude`, `ModelValueInclude`, `SkeletonInclude`, `StepsState` и `TextInclude`, генерация ARIA/привязок/классов/иконок шагов, слот-контекста и RTL-совместимой клавиатурной навигации.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Строго алфавитный порядок импортов, `StepsConstructors`, `constructorItems` и методов; ленивая инициализация `SkeletonInclude` через `canCreate` и `callInstance`; чистая декомпозиция в `StepsState`. |
| Dependencies & Usages | A | Переиспользует проектные примитивы (`AriaStaticInclude`, `EnabledInclude`, `ModelValueInclude`, `SkeletonInclude`, `TextInclude`, `isRtl`, `isMetaKey`, `isDomRuntime`), без мёртвых зависимостей. |
| Modernity vs Legacy | A | Современный строгий TS, Vue `computed` в `model` для реактивной синхронизации `modelValue ?? value`, отсутствие устаревших хелперов. |
| Component / Class / Hook Design | A | `getSkeletonClass()` безопасно выдаёт точечные классы скелетона (`classBackground`/`classText`/`classTextVariant`/`classBorder`) только при `isSkeleton`; `getItemButtonBinds()` чётко разводит `disabled` и `readonly`. |
| Security | A | Scoped-селектор `` button.${this.naming.getSubClass('button')} `` без сырого HTML и внешних URL. |
| Accessibility & ARIA | A | Полная инкапсуляция ARIA (`aria`, `getItemAria` с `aria-current="step"` и `aria-invalid="true"`, `aria-disabled="true"` для `readonly` при сохранении фокусируемости); клавиатура `Arrow*`/`Home`/`End` с RTL, пропуском `disabled`/`linear`, IME `isComposing` и `isMetaKey`. |
| SSR & Isomorphism | A | Все DOM-операции защищены `isDomRuntime()` и `isRtl()`; проверено в Node SSR-среде. |
| Memory Safety | A | Подписки `ModelValueInclude` создаются внутри `EffectScope` оркестратора и очищаются при `scope.stop()` / размонтировании; слушатели событий декларативные. |
| Bugs & Edge Cases | A | Покрыты `dot`, объектные и строковые `IconValue`, пустой `ariaLabel`, пропуск отключённых крайних шагов при `Home`/`End`, кнопки внутри слотов, `readonly` + `item.disabled`. |
| Unit Tests | A | Покрыто 10 unit-тестами в [Steps.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/__tests__/Steps.unit.test.ts), 5 интеграционными в [Steps.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/__tests__/Steps.test.ts) и 3 SSR в [Steps.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/__tests__/Steps.ssr.test.ts) (100% pass, 0 warnings). |
| Project Rules | A | Полный двуязычный TSDoc (`English / Russian`), нулевые `any` и сокращения, явные возвращаемые типы, строгий порядок членов класса. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`Steps.ts:111-113`** — **`P2`, Light Optimization / Boundary Hygiene**:
   - **Причина**: Геттер `binds` создавал лишнее поверхностное копирование `{ ...this.aria }`, хотя `AriaStaticInclude.label(...)` уже возвращает новый объект на каждый вызов.
   - **Исправление**: Возврат `this.aria` напрямую.
   ```diff
      get binds(): ConstrBind {
   -    return {
   -      ...this.aria
   -    }
   +    return this.aria
      }
   ```
   - **Проверка**: `npx vitest run src/constructors/Steps/__tests__/` (6 файлов / 34 теста pass) и `npx eslint packages/constructor/src/constructors/Steps/` (0 ошибок, 0 предупреждений).

## 3. Подробные замечания и ошибки (P0–P3)

1. **`P3` (опционально) — Пустой геттер `get classes(): ConstrClassObject`** ([Steps.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/Steps.ts#L121-L123)):
   - **Описание**: После переноса классов скелетона на внутренние элементы (`getSkeletonClass`) геттер `classes` возвращает `{}`. Оставлен без удаления ради сохранения стабильности публичного контракта `Steps` (и как точка расширения для дочерних оркестраторов); при явном согласовании можно удалить и передать `main: {}` в `StepsDesign.initClasses()`.

2. **`P3` (опционально) — Семантика режима `linear` при возврате назад** ([StepsState.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/StepsState.ts#L59-L61)):
   - **Описание**: Текущий контракт `index <= current` блокирует шаги правее активного сразу после возврата на более ранний шаг, что соответствует TSDoc в `props.ts`; при необходимости сценария «максимально достигнутый шаг» это может быть добавлено отдельной опцией в будущем.

Нерешённых замечаний `P0`–`P2` нет. Статус: **Fast Track (готово к финализации)**.
