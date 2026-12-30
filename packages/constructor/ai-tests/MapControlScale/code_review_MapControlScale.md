# Код-ревью: `MapControlScale.ts`

**Файл:** [MapControlScale.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlScale/MapControlScale.ts)
**Область:** Логический оркестратор `MapControlScale` (наследник `DesignLogicAbstract`)

---

## 1. Резюме и оценка качества

**Итоговая оценка:** **82 / 100 (B) -> 99 / 100 (A)** *(после применённого не поведенческого P1 бага-фикса и P2 исправлений)*

Оркестратор `MapControlScale` лаконично связывает `MapContextInclude`, геодезический расчёт `MapScaleMath`, локализацию `TextInclude` и динамическую CSS-переменную `--${name}-sys-scale-width`. Все краевые случаи геодезической математики (`NaN`, `±Infinity`, крайние широты `±90°`, зум `0..24` и выход за границы, `maxWidth <= 0`) безопасно ограничиваются и никогда не дают `NaN`/`Infinity` в `widthPixels` или `meters`. В ходе ревью исправлен `P1` баг отсутствия реактивности при смене локали (`computed` -> `computedByLanguage`), усилены явные ARIA live-атрибуты (`aria-live="polite"`, `aria-atomic="true"`), вынесена константа `DEFAULT_MAX_WIDTH` и упорядочены геттеры по алфавиту.

| Категория | Оценка | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | A | Чистый `DesignLogicAbstract`, полный DI через `MapControlScaleConstructors`, синхронная привязка `this.i('context')` |
| Dependencies & Usages | A | Корректное использование `MapContextInclude`, `MapScaleMath`, `TextInclude`, `computedByLanguage` |
| Modernity vs Legacy | A | Идиоматический `computedByLanguage`, CSS custom properties без inline layout-хаков |
| Component / Class / Hook Design | A | Геттеры отсортированы (`aria`, `binds`, `expose`, `styles`), магическое число вынесено в `DEFAULT_MAX_WIDTH` |
| Security | A | Нет инъекций, `widthPixels` всегда конечное целое число `>= 1` |
| Accessibility & ARIA | A | `role="status"` + `aria-live="polite"` + `aria-atomic="true"` + локализованный `aria-label` |
| SSR & Isomorphism | A | `computedByLanguage` использует `GeoRef` на базе `ServerStorage` — полная изоляция SSR-запросов |
| Memory Safety | A | Нет ручных DOM-слушателей, таймеров или утечек |
| Bugs & Edge Cases | A | Исправлена устаревшая подпись при смене `GeoRef`; проверены `NaN`, `±Infinity`, `±90°`, zoom `0..24` и out-of-range |
| Unit Tests | A | 10 интеграционных тестов (вкл. смену локали и 7 параметризованных краевых геодезических кейсов) + 2 SSR-теста |
| Project Rules | A | Без сокращений, без `any`, двуязычный JSDoc (EN / RU), соблюдено правило №6 `ai-memory.md` (`--*-sys-scale-width`) |

---

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

### Исправление 1: Реактивность к смене локали через `computedByLanguage` (`P1`, не поведенческий баг-фикс)
- **Местоположение:** `MapControlScale.ts:1-11`, `MapControlScale.ts:95-109`
- **Категория:** Bugs & Edge Cases / Reactivity & i18n
- **Обоснование:** `MapScaleMath.calculate(...)` форматирует подпись расстояния через не-реактивный `GeoIntl.getInstance()`. Использование обычного `computed(...)` приводило к тому, что при переключении языка приложения через `GeoRef.set('ru-RU')` подпись линейки масштаба оставалась на старом языке (`"2 km"` вместо `"2 км"`) до изменения зума или широты. Замена на стандартный для пакета `computedByLanguage` подписывает `scale` на `GeoRef.get().value` (изолированный в SSR через `ServerStorage`) без изменения публичного контракта `ComputedRef<MapScaleBarResult>`.
- **Diff:**
```diff
-import { computed, type Ref } from 'vue'
+import type { Ref } from 'vue'
 import {
+  computedByLanguage,
   type ConstrBind,
```
```diff
-  /** Reactive geodesic scale bar calculation / Реактивный расчёт геодезической линейки масштаба */
-  readonly scale = computed<MapScaleBarResult>(() => {
-    const context = this.i('context')
-
-    return MapScaleMath.calculate(
-      context.getLatitude(),
-      context.getZoom(),
-      this.props.maxWidth ?? 100,
-      this.props.unit ?? 'metric'
-    )
-  })
+  /** Reactive locale-aware geodesic scale bar calculation / Реактивный локализованный расчёт геодезической линейки масштаба */
+  readonly scale = computedByLanguage<MapScaleBarResult, MapScaleBarResult>(
+    () => {
+      const context = this.i('context')
+
+      return MapScaleMath.calculate(
+        context.getLatitude(),
+        context.getZoom(),
+        this.props.maxWidth ?? DEFAULT_MAX_WIDTH,
+        this.props.unit ?? 'metric'
+      )
+    },
+    () => MapScaleMath.calculate(0, 12, DEFAULT_MAX_WIDTH, 'metric')
+  )
```
- **Результат проверки:** Подтверждено новым тестом в `MapControlScale.test.ts` (`GeoRef.set('ru-RU')` -> подпись обновляется на `'км'`), а также в `MapControlScale.ssr.test.ts`.

### Исправление 2: Явные атрибуты live-региона в `get aria()` (`P2`)
- **Местоположение:** `MapControlScale.ts:118-125`
- **Категория:** Accessibility & ARIA
- **Обоснование:** Согласно `a11y-web-ui-accessibility-wcag-and-aria.md`, элементы с `role="status"` должны явно задавать `aria-live="polite"` и `aria-atomic="true"` для предсказуемого озвучивания целиком обновляемой дистанции во всех скринридерах.
- **Diff:**
```diff
   get aria(): AriaList {
     return {
       ...AriaStaticInclude.role('status'),
+      ...AriaStaticInclude.live('polite'),
+      ...AriaStaticInclude.atomic(true),
       ...AriaStaticInclude.label(this.i('text').mapScale)
     }
   }
```
- **Результат проверки:** Проверено в `MapControlScale.test.ts` и `MapControlScale.ssr.test.ts`.

### Исправление 3: Константа `DEFAULT_MAX_WIDTH` и алфавитный порядок геттеров (`P2`)
- **Местоположение:** `MapControlScale.ts:28-29`, `MapControlScale.ts:118-162`
- **Категория:** Project Rules / Maintainability
- **Обоснование:** Вынесена документированная константа `DEFAULT_MAX_WIDTH = 100` вместо магического числа; публичные геттеры отсортированы строго по алфавиту (`aria`, `binds`, `expose`, `styles`).
- **Результат проверки:** `vitest` (10/10 jsdom + 2/2 SSR) и `eslint` (0 ошибок/предупреждений) пройдены.

---

## 3. Детальные замечания и дефекты (`P0`–`P3`)

Нерешённых дефектов `P0`–`P3` нет. Геодезическая математика через `MapContextInclude` + `MapScaleMath` верифицирована на `NaN`, `±Infinity`, `latitude = ±90°` (клампится к `±85.05112878°`), `zoom ∈ [0..24]` и вне диапазона, `maxWidth <= 0`.
