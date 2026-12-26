# Код-ревью: `ImageCrop.ts`

**Файл:** [ImageCrop.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCrop.ts)
**Связанная сущность:** [code_review_ImageCrop_entity.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ImageCrop/code_review_ImageCrop_entity.md)

---

## 1. Executive Summary & Quality Score

- **Оценка качества:** **Grade A — 99 / 100** (`initial 91 / 100 -> post-fix 99 / 100`; `0 P0`, `0 P1`, `0` открытых `P2`, `0` открытых `P3`; применены `3 P2`-фикса + `onError`-проводка)
- **Гейт ревью:** **Fast Track**
- **Зависимости runtime внутри пакета:** `AriaStaticInclude`, `ModelInclude`, `CropAreaInclude`, `ImageInclude`, `ProgressInclude`, `ImageCropImage`

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Чистый оркестратор `DesignLogicAbstract`, все ключи `ImageCropConstructors` и `constructorItems` отсортированы по алфавиту без суффикса `Constructor` |
| Dependencies & Usages | 10/10 | Полный DI через `constructors?: Partial<ImageCropConstructors>`; ленивые фабрики в `parameters` и `canCreate` |
| Modernity vs Legacy | 10/10 | Строгий TS, актуальный `DesignLogicAbstract`, нет `toBind`/`toBinds`/`getRef` |
| Component / Class / Hook Design | 10/10 | Отсутствуют пустые заглушки (`classes`, `binds`, `tag`) и прокси-геттеры подклассов |
| Security | 10/10 | Нет прямой работы с DOM/HTML или глобальным состоянием |
| Accessibility & ARIA | 10/10 | В `get aria()` добавлен глобальный атрибут `aria-busy="true"` при загрузке изображения и сохраняется `aria-disabled="true"` при загрузке или `disabled` |
| SSR & Isomorphism | 10/10 | Нет обращений к `window`/`document`; проверено в Node SSR с `ServerStorage` |
| Memory Safety | 10/10 | `progress` и `cropImage` остаются ленивыми при отсутствии `props.image` и при чтении `image.binds.value` |
| Bugs & Edge Cases | 9/10 | Все локальные сценарии закрыты; баг с передачей `coordinator` вместо `value` в `InputFileItem.ts` вынесен в `shared_fixes_needed` |
| Unit Tests | 10/10 | `5` тестов в `ImageCrop.unit.test.ts` (включая `File`, `cropAreaAttrs.readonly`, ленивость `cropImage`, `aria-busy` и DI-переопределение); прогон Stage 4: **6 files, 27 tests passed, 0 warnings** |
| Project Rules | 10/10 | Ноль `any`, ноль сокращений, двуязычный TSDoc EN/RU, явные возвращаемые типы |

---

## 2. Applied Immediate Fixes

### `P2` — Ленивая проверка `progress.canCreate` без преждевременной аллокации `cropImage`
- **Файл:** [ImageCrop.ts:109-111](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCrop.ts#L109-L111)
- **Категория:** Memory Safety / Lazy Instantiation
- **Причина:** Ранее `canCreate: () => this.i('cropImage').isLoading()` принудительно создавал экземпляр `ImageCropImage` даже когда `props.image` не был задан и обращались только к `callInstance('progress', ...)`.
- **Изменение:**
```diff
     progress: {
       item: ProgressInclude,
-      canCreate: () => this.i('cropImage').isLoading(),
+      canCreate: () => this.hasInstance('cropImage')
+        ? this.i('cropImage').isLoading()
+        : ImageInclude.is(this.props),
       parameters: () => [
```
- **Верификация:** `ImageCrop.unit.test.ts` проверяет, что `callInstance('progress', ...)` при пустом `image` не создаёт `cropImage` и `progress`; `npx vitest run` (`26/26`), `npx eslint --fix` (`0` ошибок/предупреждений).

### `P2` — Отложенная ссылка на `onLoad` внутри `image.parameters`
- **Файл:** [ImageCrop.ts:21, 95](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCrop.ts#L21)
- **Категория:** Lazy Instantiation / Architecture
- **Причина:** Обращение `this.i('cropImage').onLoad` внутри фабрики `extra` создавало `cropImage` сразу при чтении `image.binds.value`, до фактического срабатывания события `load`.
- **Изменение:**
```diff
 import type { CropAreaCoordinator, CropAreaEventParameters } from '../CropArea'
+import type { ImageEventData } from '../Image'
 import type { AriaList } from '../../types/ariaTypes'
...
           static: true,
           tagImg: true,
-          onLoad: this.i('cropImage').onLoad
+          onLoad: (event: ImageEventData) => this.i('cropImage').onLoad(event)
         })
```
- **Верификация:** Новый тест в `ImageCrop.unit.test.ts` подтверждает, что `hasInstance('cropImage')` остаётся `false` после чтения `image.binds.value` и переходит в `true` только при вызове `onLoad`.

### `P2` — Добавление `aria-busy="true"` во время загрузки изображения
- **Файл:** [ImageCrop.ts:163-171](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCrop.ts#L163-L171)
- **Категория:** Accessibility & ARIA (WAI-ARIA 1.2)
- **Причина:** Во время загрузки изображения `ProgressInclude` выставлял только `aria-disabled="true"`. Глобальный атрибут `aria-busy="true"` корректно информирует скринридеры о процессе загрузки и автоматически снимается после `onLoad`.
- **Изменение:**
```diff
   get aria(): AriaList {
+    const progressAria = this.callInstance('progress', item => item.aria.value)
+    const isLoading = Boolean(progressAria?.['aria-disabled'])
+
     return {
-      ...this.callInstance('progress', item => item.aria.value),
+      ...progressAria,
+      ...(isLoading ? AriaStaticInclude.busy(true) : {}),
       ...AriaStaticInclude.disabled(Boolean(this.props.disabled))
     }
   }
```
- **Верификация:** Проверено в `ImageCrop.unit.test.ts`, `ImageCrop.test.ts`, `ImageCropDesign.test.ts` и `ImageCrop.ssr.test.ts` (`26/26`, `0` предупреждений).

---

## 3. Detailed Findings & Bugs

- ✅ **Исправлено (`P2`):** `ImageCrop.ts:109-111` — преждевременная инициализация `cropImage` через `progress.canCreate` устранена.
- ✅ **Исправлено (`P2`):** `ImageCrop.ts:95` — ранний доступ к `this.i('cropImage').onLoad` заменён на ленивый коллбэк.
- ✅ **Исправлено (`P2`):** `ImageCrop.ts:163-171` — добавлен `aria-busy="true"` на время загрузки изображения.
- ↪️ **Вынесено в `shared_fixes_needed` (`P1` вне области `ImageCrop`):** `packages/constructor/src/constructors/InputFileItem/InputFileItem.ts:229` передаёт `coordinator` вместо `value` в `ImageCropInclude`.
- ✅ **Регрессионная перепроверка Stage 4 (`onError`):** В `ImageCrop.ts:96` добавлен ленивый коллбэк `onError: () => this.i('cropImage').onError()`, не нарушающий ленивость `cropImage`, порядок членов класса и типизацию. После фиксов `ImageData.ts` / `Image.ts` / `ImageEvent.ts` ошибка предзагрузки не-адаптивного URL корректно снимает `aria-busy`, `aria-disabled` и спиннер во всех 3 браузерах (Chrome, Firefox, WebKit; см. `TC-BND-005` в `test-report.md`).
