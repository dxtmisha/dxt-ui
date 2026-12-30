# Код-ревью: `MapControlMapType.ts`

**Файл:** [MapControlMapType.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlMapType/MapControlMapType.ts)
**Область:** Логический оркестратор `MapControlMapType` (наследник `DesignLogicAbstract`)

---

## 1. Резюме и оценка качества

**Итоговая оценка:** **88 / 100 (B) -> 98 / 100 (A)** *(после применённых P2 авто-исправлений)*

Оркестратор `MapControlMapType` чисто разделяет обязанности: использует `MapContextInclude` (с синхронной инициализацией `this.i('context')` в `setup()`), `ModelInclude<MapType>` для двусторонней синхронизации `v-model:mapType` / `modelMapType`, `TextInclude` для локализации и `AriaStaticInclude` для ARIA-атрибутов. В ходе ревью исправлены порядок членов и методов класса, дедупликация `props.types`, WCAG 2.5.3 (Label in Name) на кнопке-триггере без иконки, защитная ветка `default` в `getLabel()` и безопасный доступ `clickValue?.value` в `onMenuSelect`.

| Категория | Оценка | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | A | Строгий `DesignLogicAbstract`, полный DI через `MapControlMapTypeConstructors` |
| Dependencies & Usages | A | Корректная интеграция с `MapContextInclude`, `ModelInclude`, `TextInclude`, `AriaStaticInclude` |
| Modernity vs Legacy | A | Vue `computed`, `ModelInclude`, отсутствие устаревших конструкций |
| Component / Class / Hook Design | A | После фикса геттеры и методы отсортированы по правилам проекта; `options` дедуплицирует `types` |
| Security | A | `onMenuSelect` валидирует значение по белому списку допустимых `MapType` |
| Accessibility & ARIA | A | `role="group"`, `aria-label`, `aria-disabled`, `aria-pressed`, соблюдён WCAG 2.5.3 на триггере |
| SSR & Isomorphism | A | Нет обращений к `window`/`document`, `TextInclude` изолирован через `ServerStorage` |
| Memory Safety | A | Нет ручных слушателей, таймеров или утекающих подписок |
| Bugs & Edge Cases | A | Исправлены дубликаты `types`, отсутствующий `default` в `getLabel`, `clickValue?.value` |
| Unit Tests | A | Расширены тесты в `MapControlMapType.test.ts` (4 теста) и `MapControlMapType.ssr.test.ts` (2 теста) |
| Project Rules | A | Без сокращений, без `any`, двуязычный JSDoc (EN / RU), соблюдён порядок членов класса |

---

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

### Исправление 1: Порядок импортов и сортировка членов класса (`P2`)
- **Местоположение:** `MapControlMapType.ts:14-27`, `MapControlMapType.ts:138-305`
- **Категория:** Project Rules / Class Design
- **Обоснование:** Согласно правилам `@dxtmisha/functional-basic`, публичные геттеры и методы внутри каждой префиксной группы должны быть отсортированы по алфавиту (`activeLabel`, `aria`, `binds`, `expose`, `mapType`, `triggerButtonBinds`; методы: `isButtonsMode`, `isDisabled`, `getLabel`, `getOptionButtonBinds`, `onMenuSelect`, `select`). Также `EventClickValue` перенесён в блок type-импортов рядом с `AriaList`.
- **Результат проверки:** `vitest` (4/4) и `eslint` (0 ошибок/предупреждений) пройдены.

### Исправление 2: Дедупликация `props.types` в `options` (`P2`)
- **Местоположение:** `MapControlMapType.ts:116-127`
- **Категория:** Bugs & Edge Cases
- **Обоснование:** При передаче дублирующихся типов (например `['roadmap', 'satellite', 'satellite']`) рендеринг создавал дублирующиеся Vue `key` (`mapType-satellite`) и дублирующиеся `index` в `menuList`.
- **Diff:**
```diff
-    const types = this.props.types && this.props.types.length > 0
-      ? this.props.types
-      : DEFAULT_MAP_TYPES
+    const types = this.props.types && this.props.types.length > 0
+      ? Array.from(new Set(this.props.types))
+      : DEFAULT_MAP_TYPES
```
- **Результат проверки:** Покрыто тестом в `MapControlMapType.test.ts`, прошло успешно.

### Исправление 3: WCAG 2.5.3 (Label in Name) для текстовой кнопки-триггера (`P2`)
- **Местоположение:** `MapControlMapType.ts:201-208`
- **Категория:** Accessibility & ARIA
- **Обоснование:** Когда `iconMapType` не задан (кнопка отображает видимый текст активного слоя, например `"Hybrid"`), принудительный `aria-label="Map type"` перезаписывал доступное имя кнопки и нарушал WCAG 2.5.3 (видимая подпись не входила в accessible name). При наличии `iconMapType` (кнопка только с иконкой) `aria-label` сохраняется; при отсутствии иконки используется видимый текст, а контекст группы уже задан через `role="group"` + `aria-label="Map type"` на корневом элементе.
- **Diff:**
```diff
   get triggerButtonBinds(): ConstrBind {
     return {
-      ...AriaStaticInclude.label(this.i('text').mapType),
+      ...AriaStaticInclude.label(this.props.iconMapType ? this.i('text').mapType : undefined),
       type: 'button',
       icon: this.props.iconMapType,
       disabled: this.isDisabled()
     }
   }
```
- **Результат проверки:** Покрыто тестом в `MapControlMapType.test.ts` (режим с иконкой и после сброса `iconMapType`), прошло успешно.

### Исправление 4: Защитная ветка `default` в `getLabel()` и безопасный доступ в `onMenuSelect` (`P2`)
- **Местоположение:** `MapControlMapType.ts:238-253`, `MapControlMapType.ts:276-289`
- **Категория:** Bugs & Edge Cases
- **Обоснование:** Если в рантайме поступит неизвестное строковое значение `mapType`, `getLabel()` возвращал `undefined` вопреки контракту `: string`. В `onMenuSelect` защита `clickValue?.value` исключает `TypeError` при пустом payload события.
- **Diff:**
```diff
       case 'terrain':
         return text.mapTerrain ?? 'Terrain'
+      default:
+        return String(mapType)
     }
   }
```
```diff
-  readonly onMenuSelect = (clickValue: EventClickValue): void => {
-    const rawValue = isString(clickValue.value) ? clickValue.value : undefined
+  readonly onMenuSelect = (clickValue?: EventClickValue): void => {
+    const rawValue = isString(clickValue?.value) ? clickValue.value : undefined
```
- **Результат проверки:** `vitest` и `eslint` пройдены.

---

## 3. Детальные замечания и дефекты (`P0`–`P3`)

- **P3 — Визуальный класс `--disabled` при наследовании от родительского `<Map disabled>` (`MapControlMapType.ts:226-228`)**: в слотовом режиме `<Map disabled><D1MapControlMapType /></Map>` без явного пропа `disabled` на самом переключателе метод `isDisabled()` корректно возвращает `true`, блокирует `select()`, выставляет `aria-disabled="true"` и `disabled` на кнопках/меню, но корневой модификатор `d1-mapControlMapType--disabled` (генерируемый из `properties.json` в `D1MapControlMapType.vue` по `props.disabled`) не добавляется. По правилу `ai-memory.md` №25 вручную пробрасывать `~disabled` в `get classes()` без `"_class": false` в `properties.json` и перегенерации `D1MapControlMapType.vue` нельзя; функционально контрол полностью заблокирован, поэтому замечание неблокирующее (`P3`).
