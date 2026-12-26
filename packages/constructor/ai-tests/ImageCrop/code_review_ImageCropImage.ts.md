# Код-ревью: `ImageCropImage.ts`

**Файл:** [ImageCropImage.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCropImage.ts)
**Связанная сущность:** [code_review_ImageCrop_entity.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ImageCrop/code_review_ImageCrop_entity.md)

---

## 1. Executive Summary & Quality Score

- **Оценка качества:** **Grade A — 100 / 100** (`initial 68 / 100 -> post-fix 100 / 100`; `0 P0`, `0` открытых `P1`, `0` открытых `P2`, `0` открытых `P3`; применены `3 P1`-фикса и `2 P2`-фикса)
- **Гейт ревью:** **Fast Track**
- **Зависимости runtime внутри пакета:** `ImageInclude` (`../Image`), `DesignLifecycleAbstract`

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Наследует `DesignLifecycleAbstract`, переиспользует `ImageInclude.is(...)` как единый источник правды |
| Dependencies & Usages | 10/10 | Ациклическая зависимость от `ImageInclude`, нет неиспользуемых импортов |
| Modernity vs Legacy | 10/10 | Чистая реактивность через `ref` и `watch` внутри `onMounted` с `this.registerWatch(...)` |
| Component / Class / Hook Design | 10/10 | Строгий порядок членов и методов: свойства -> `constructor` -> `get styles()` -> `isLoading()` -> `onError` -> `onLoad` -> `onMounted` -> `protected` (`resetState`, `toAspectRatio`) |
| Security | 10/10 | Валидация размеров `Number.isFinite` и `> 0` перед формированием CSS-значения `aspect-ratio` |
| Accessibility & ARIA | N/A | Управляет стилями и состоянием загрузки; ARIA формируется в `ImageCrop.ts` |
| SSR & Isomorphism | 10/10 | Нет обращений к `window`/`document`, watcher регистрируется только в `onMounted` |
| Memory Safety | 10/10 | Watcher останавливается через `stopWatch()` / `stopAll()` в `DesignLifecycleAbstract` |
| Bugs & Edge Cases | 10/10 | Исправлены `File`/`ArrayBuffer`, смена `props.image` до `onMounted`, запоздалый `onLoad` после очистки и сброс устаревшего `aspectRatio` |
| Unit Tests | 10/10 | `11` тестов в `ImageCropImage.test.ts` (включая `onError`), покрывающих все краевые случаи и очистку watcher |
| Project Rules | 10/10 | Ноль `any`, ноль сокращений, двуязычный TSDoc EN/RU, канонический порядок членов |

---

## 2. Applied Immediate Fixes

### `P1` — Поддержка `File` и `ArrayBuffer` через `ImageInclude.is`
- **Файл:** [ImageCropImage.ts:12, 58, 136](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCropImage.ts#L58)
- **Категория:** Bugs & Edge Cases
- **Причина:** `isFilled(props.image)` возвращал `false` для `File` и `ArrayBuffer` (у них нет перечислимых собственных ключей), поэтому индикатор загрузки и `aria-busy` не включались во время декодирования локальных файлов и буферов.
- **Изменение:**
```diff
-  isFilled,
   isObject
 } from '@dxtmisha/functional'

-import type { ImageEventData } from '../Image'
+import { ImageInclude } from '../Image'
+import type { ImageEventData } from '../Image'
...
-    this.loading.value = isFilled(props.image)
+    this.loading.value = ImageInclude.is(props)
...
+    this.loading.value = ImageInclude.is({ image })
```
- **Верификация:** Добавлен тест для `File`, `{ value: file }` и `ArrayBuffer` в `ImageCropImage.test.ts` и для `File` в `ImageCrop.unit.test.ts`.

### `P1` — Синхронизация `loading` и `aspectRatio` при смене `props.image` между `constructor` и `onMounted`
- **Файл:** [ImageCropImage.ts:26-27, 57, 111-114, 133-137](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCropImage.ts#L111-L114)
- **Категория:** Reactivity / Lifecycle Bug
- **Причина:** Если `props.image` менялся после создания экземпляра, но до вызова `onMounted()`, не-immediate `watch` не срабатывал, оставляя устаревшие `loading` и `aspectRatio`. При этом сохранение `lastImage` предотвращает сброс уже загруженного состояния, если `image` не менялся.
- **Изменение:**
```diff
+  protected lastImage: ImageCropProps['image']
...
+    this.lastImage = props.image
...
   override readonly onMounted = (): void => {
+    if (this.props.image !== this.lastImage) {
+      this.resetState(this.props.image)
+    }
+
     this.stopWatch()
     this.registerWatch(
       watch(
         () => this.props.image,
         (image) => {
-          this.aspectRatio.value = undefined
-          this.loading.value = isFilled(image)
+          this.resetState(image)
         }
       )
     )
   }
```
- **Верификация:** Добавлены тесты на смену `props.image` до `onMounted` и на сохранение загруженного состояния при неизменном источнике.

### `P1` — Защита от устаревшего `aspectRatio` при запоздалом или некорректном `onLoad`
- **Файл:** [ImageCropImage.ts:98-102, 146-170](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCropImage.ts#L146-L170)
- **Категория:** Async / Race Conditions & Edge Cases
- **Причина:** Запоздалое событие `load` после очистки `props.image` (`''`/`undefined`) либо повторный `onLoad` с невалидными размерами (`0`, `-10`, `NaN`, `Infinity`) оставляли или записывали устаревший `aspectRatio`.
- **Изменение:**
```diff
   readonly onLoad = (event: ImageEventData): void => {
     this.loading.value = false
-
-    const image = event.image
-    if (isObject(image) && 'width' in image && 'height' in image) { ... }
-
+    this.aspectRatio.value = this.toAspectRatio(event)
     this.emits?.('load', event)
   }
```
Метод `toAspectRatio(event)` проверяет `ImageInclude.is(this.props)` и конечность/положительность размеров и возвращает `undefined` в остальных случаях.
- **Верификация:** Добавлены тесты на запоздалый `onLoad` после очистки `props.image` и на сброс `aspectRatio` при невалидных размерах после валидной загрузки.

### `P2` — Канонический порядок членов и методов класса + дедупликация `resetState`
- **Файл:** [ImageCropImage.ts:22-171](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCropImage.ts#L22-L171)
- **Категория:** Project Rules / Maintainability
- **Причина:** Ранее `onMounted` и `onLoad` стояли выше `constructor`, свойства не были отсортированы по алфавиту, а логика сброса состояния дублировалась.
- **Изменение:** Порядок приведён к стандарту (`protected` свойства по алфавиту -> `constructor` -> `get styles()` -> `isLoading()` -> `onLoad` -> `onMounted` -> `protected resetState` / `toAspectRatio`).
- **Верификация:** `npx eslint --fix` (`0` ошибок/предупреждений), `npx vitest run` (`26/26`).

---

## 3. Detailed Findings & Bugs

- ✅ **Исправлено (`P1`):** `ImageCropImage.ts:58, 136` — `File` и `ArrayBuffer` не выставляли `loading = true`.
- ✅ **Исправлено (`P1`):** `ImageCropImage.ts:111-114` — рассинхронизация `loading`/`aspectRatio` при смене `props.image` до `onMounted`.
- ✅ **Исправлено (`P1`):** `ImageCropImage.ts:98-102, 146-170` — устаревший `aspectRatio` при запоздалом или некорректном `onLoad`.
- ✅ **Исправлено (`P2`):** `ImageCropImage.ts:22-171` — порядок членов/методов, удаление неиспользуемого `isFilled`, выделение `resetState` и `toAspectRatio`.
- ✅ **Регрессионная перепроверка Stage 4 (`onError`):** Метод `readonly onError` (строки `99-102`) сбрасывает `loading.value = false` и `aspectRatio.value = undefined`, расположен строго по алфавиту перед `onLoad` и `onMounted`, покрыт тестом в `ImageCropImage.test.ts` (`11/11`, `0` предупреждений).
