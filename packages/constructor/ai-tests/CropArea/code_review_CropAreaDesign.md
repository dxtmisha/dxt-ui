# Код-ревью: `CropAreaDesign.tsx`

- **Файл**: [CropAreaDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CropArea/CropAreaDesign.tsx)
- **Сущность**: `CropArea` (слой сборки VNode и CSS-классов)
- **Зависимости**: `vue` (`h`, `mergeProps`, `VNode`), `DesignConstructorAbstract`, `CropArea`

## 1. Executive Summary & Quality Score

- **Оценка**: **`A — 100/100`**
- **Вердикт**: Fast Track. Чистый класс дизайна, полностью соответствующий `ai-developer.md`.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Наследует `DesignConstructorAbstract`, рендер-хелперы вынесены в arrow-свойства (`renderCenter`, `renderCrop`, `renderLeft`, `renderMove`, `renderRight`). |
| Dependencies & Usages | A | Корректная DI-инъекция `ItemConstructor: typeof CropArea = CropArea`. |
| Modernity vs Legacy | A | Использует `mergeProps(this.getAttrs(), this.item.binds, ...)` для безопасного объединения пользовательских и внутренних обработчиков/атрибутов. |
| Component / Class / Hook Design | A | Системный блок `// :classes [!]` в `initClasses()` не изменён; `initExpose()` лениво делегирует `get`/`set`/`reset` в `this.item.i('position')`. |
| Security | A | Нет `innerHTML`, `v-html` или небезопасной интерполяции; `data-value` принимает строгий union `CropAreaDirection`. |
| Accessibility & ARIA | A | Пробрасывает `this.item.binds` и пользовательские `attrs` (`role`, `aria-label`). |
| SSR & Isomorphism | A | Нет обращений к `window`/`document`; при `readonly: true` возвращает `undefined` (рендерит `<!---->`). |
| Memory Safety | A | Нет локальных слушателей, таймеров или наблюдателей. |
| Bugs & Edge Cases | A | Проверен переключением `readonly` (`true ↔ false`) и `v-if` в unit/integration тестах и браузере. |
| Unit Tests | A | Покрыт `CropAreaDesign.test.ts` (4/4), `CropArea.test.ts` (7/7), `CropArea.ssr.test.ts` (3/3). |
| Project Rules | A | Двуязычный JSDoc, нет `any`, нет сокращений, порядок членов соответствует стандарту. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

No automated fixes required (code is originally clean).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Замечаний нет.
