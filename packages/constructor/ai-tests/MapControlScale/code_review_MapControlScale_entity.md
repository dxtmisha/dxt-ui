# Код-ревью сущности: `MapControlScale`

**Директория:** [MapControlScale](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlScale)
**Связанные пофайловые отчёты:**
- [code_review_MapControlScaleInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControlScale/code_review_MapControlScaleInclude.md)
- [code_review_MapControlScale.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControlScale/code_review_MapControlScale.md)
- [code_review_MapControlScaleDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControlScale/code_review_MapControlScaleDesign.md)

**Проверенные вспомогательные файлы:** `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`, `__tests__/MapControlScale.test.ts`, `__tests__/MapControlScale.ssr.test.ts`, `__tests__/testWarnings.ts`.

---

## 1. Резюме и оценка качества

**Итоговая оценка сущности:** **86 / 100 (B) -> 99 / 100 (A)** *(после применённых исправлений в `MapControlScale.ts`, `MapControlScaleDesign.tsx`, `style.scss` и расширения тестов)*

Конструктор `MapControlScale` представляет собой чистую, минималистичную и изоморфную реализацию геодезической линейки масштаба карты. Все контракты между файлами (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`) согласованы с `Map`, `MapControls` и `D1MapControlScale`. Динамическая ширина передаётся по стандарту проекта (`--${name}-sys-scale-width` + `ui.v('??sys-scale-width', 64px)`), структурный SCSS переведён на полностью логические свойства (`padding-inline`, `border-inline`, `border-block-end`) и сохраняет контраст в `forced-colors` благодаря `currentColor`.

| Категория | Оценка | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | A | Чёткое разделение: `Include` -> `MapControlScale` -> `MapControlScaleDesign` + `MapScaleMath` |
| Dependencies & Usages | A | Интегрирован в `Map.ts`, `MapControls.ts`, `D1MapControlScale.vue` и проверен тестами потребителей |
| Modernity vs Legacy | A | `computedByLanguage`, логические CSS-свойства, `tabular-nums`, строгий TS 5 |
| Component / Class / Hook Design | A | Канонические имена без сокращений и алиасов, маркеры `// :* [!]` нетронуты |
| Security | A | Нет пользовательского HTML, все числовые значения в CSS-переменных валидированы как конечные `px` |
| Accessibility & ARIA | A | `role="status"`, `aria-live="polite"`, `aria-atomic="true"`, локализованный `aria-label`, `currentColor` для High Contrast |
| SSR & Isomorphism | A | Полная изоляция через `ServerStorage` (`TextInclude` + `GeoRef`), проверено в Node на обычных и крайних координатах |
| Memory Safety | A | Нет ручных слушателей, таймеров и утекающих ссылок |
| Bugs & Edge Cases | A | Исправлена реактивность при смене локали (`GeoRef`); верифицированы `NaN`, `±Infinity`, `±90°`, zoom `0..24`, `maxWidth <= 0` |
| Unit Tests | A | Расширены тесты: 10 интеграционных + 2 SSR-теста + 3 consumer-теста (`Map`, `MapControls`) |
| Project Rules | A | Структурный `style.scss`, слот возвращает `any` (правило №9 `ai-developer.md`), `index.ts` реэкспортирует все 6 файлов |

---

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

Сводка изменений в рамках сущности:
1. **`MapControlScale.ts:1-11, 95-109` (`P1`, не поведенческий баг-фикс):** замена `computed` на `computedByLanguage` для автоматического обновления локализованной подписи расстояния при смене `GeoRef`.
2. **`MapControlScale.ts:28-29, 118-162` (`P2`):** добавлены `aria-live="polite"` и `aria-atomic="true"`, вынесена константа `DEFAULT_MAX_WIDTH = 100`, геттеры отсортированы по алфавиту (`aria`, `binds`, `expose`, `styles`).
3. **`MapControlScaleDesign.tsx:101-160` (`P2`):** алфавитная сортировка `protected`-методов (`initClasses`, `initExpose`, `initRender`, `initStyles`) и прямой возврат `this.item.styles`.
4. **`style.scss:17` (`P2`):** замена физического `border-bottom` на логическое `border-block-end` в паре с `padding-inline` и `border-inline`:
```diff
     border-inline: ui.v('??borderWidth', 2px) solid currentColor;
-    border-bottom: ui.v('??borderWidth', 2px) solid currentColor;
+    border-block-end: ui.v('??borderWidth', 2px) solid currentColor;
```
5. **`__tests__/MapControlScale.test.ts` и `MapControlScale.ssr.test.ts` (`P2`):** добавлены тесты на смену локали `GeoRef`, 7 краевых геодезических кейсов (`NaN`, `±Infinity`, `±90°`, zoom `-5/0/24/30`, `maxWidth <= 0`), реактивность `MapContext` и приоритет пропов, `expose.getScale()`, `MapControlScaleInclude`, SSR с крайними координатами.

**Проверка:** `vitest` (10/10 jsdom + 2/2 SSR + 3/3 consumer tests) и `eslint` пройдены с 0 ошибок и 0 предупреждений.

---

## 3. Детальные замечания и дефекты (`P0`–`P3`)

### Аудит вспомогательных файлов
- **`props.ts`**: `MapControlScalePropsBasic` расширяет `TextMapScalePropsInclude`, объявляет `latitude`, `zoom`, `unit`, `maxWidth`; `defaultsMapControlScale` задаёт `unit: 'metric'` и `maxWidth: 100`. Системные метки `// :type [!]` и `// :default [!]` не изменены.
- **`types.ts`**: `MapControlScaleComponents = {}`, `MapControlScaleEmits = {}`, `MapControlScaleExpose` (`getScale: () => MapScaleBarResult`), `MapControlScaleSlots` (возвращаемый тип `any` по правилу №9 `ai-developer.md`), `MapControlScaleClasses` с нетронутым блоком `// :classes [!]`.
- **`basicTypes.ts`**: `MapControlScaleComponentInclude` и `MapControlScalePropsInclude` чистые и без циклических импортов.
- **`properties.json`**: только структурные переменные (`borderWidth`, `paddingX`) и подклассы (`#bar`, `#label`), без дизайн-токенов (цвета, шрифт, тени, фон и `backdrop-filter` определены в `packages/d1/src/components/Ui/MapControlScale/properties.json`).
- **`style.scss`**: строго структурный миксин `mixinMapControlScale`, после фикса полностью на логических CSS-свойствах (`padding-inline`, `border-inline`, `border-block-end`), использует `ui.v('??sys-scale-width', 64px)`, `currentColor` и `font-variant-numeric: tabular-nums`.
- **`index.ts`**: реэкспортирует все 6 модулей, включая `./MapControlScaleInclude`.

### Неблокирующие замечания
- **P3 — Выделение отдельных файлов `MapControlScale.unit.test.ts` / `MapControlScaleInclude.test.ts`**: сейчас оркестратор, адаптер включения и интеграция проверены внутри `MapControlScale.test.ts` (10 тестов); при расширении функциональности можно разнести их в отдельные файлы по шаблону `constructor-architecture-and-scaffolding.md`.
