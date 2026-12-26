# Код-ревью сущности: `ImageCrop`

**Директория конструктора:** [src/constructors/ImageCrop](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop)
**Обёртка D1:** [packages/d1/src/components/Ui/ImageCrop](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/ImageCrop)
**Отчёты по файлам с логикой:**
- [code_review_ImageCrop.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ImageCrop/code_review_ImageCrop.ts.md)
- [code_review_ImageCropDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ImageCrop/code_review_ImageCropDesign.tsx.md)
- [code_review_ImageCropImage.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ImageCrop/code_review_ImageCropImage.ts.md)
- [code_review_ImageCropInclude.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ImageCrop/code_review_ImageCropInclude.ts.md)

---

## 1. Executive Summary & Quality Score

- **Оценка качества:** **Grade A — 99 / 100** (`initial 85 / 100 -> post-fix 99 / 100`; `0 P0`, `0` открытых `P1` внутри `ImageCrop`, `0` открытых `P2`, `0` открытых `P3`)
- **Гейт ревью:** **Fast Track** (внутри границ `ImageCrop` открытых блокеров нет; найден `1` внешний дефект в `InputFileItem.ts`, передан в `shared_fixes_needed`)
- **Верификация:** `npx vitest run src/constructors/ImageCrop` — **6 files, 27 tests passed, 0 warnings**; `npx eslint --fix` — **0 errors, 0 warnings**

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Чёткое разделение на оркестратор (`ImageCrop`), рендерер (`ImageCropDesign`), логику загрузки (`ImageCropImage`) и включение (`ImageCropInclude`) |
| Dependencies & Usages | 9/10 | Внутренние контракты согласованы; `InputFileItem.ts:229` передаёт ошибочный проп `coordinator` вместо `value` (зафиксировано в `shared_fixes_needed`) |
| Modernity vs Legacy | 10/10 | Строгий TS, `mergeProps`, чистые `import type`, `DesignLogicAbstract` / `DesignLifecycleAbstract` |
| Component / Class / Hook Design | 10/10 | Полный DI, ленивые фабрики, нет пустых заглушек и прокси-геттеров, порядок членов `ImageCropImage` и `ImageCropInclude` приведён к стандарту |
| Security | 10/10 | Безопасный VNode-рендер и строгая проверка числовых размеров перед формированием `aspect-ratio` |
| Accessibility & ARIA | 10/10 | Добавлен `aria-busy="true"` при загрузке; `aria-disabled="true"` при загрузке и `disabled` (примечание по размеру ручек `CropArea` относится к отдельному конструктору `CropArea`) |
| SSR & Isomorphism | 10/10 | Полная изоляция от браузерных глобалей и `ServerStorage` проверены в Node SSR |
| Memory Safety | 10/10 | Ленивая инициализация `cropImage`/`image`/`cropArea`/`progress`, остановка watcher при `stopAll()` |
| Bugs & Edge Cases | 10/10 | Устранены баги `File`/`ArrayBuffer`, смены `props.image` до `onMounted`, запоздалого/невалидного `onLoad` |
| Unit Tests | 10/10 | Добавлен `testWarnings.ts` и расширены все 6 тестовых наборов (`17 -> 26` тестов), включая обратную связь `v-model` |
| Project Rules | 10/10 | Системные метки `// :* [!]` сохранены, слот `ImageCropSlots.default` возвращает `any`, `style.scss` структурный и с завершающим `\n` |

---

## 2. Applied Immediate Fixes

- **`P1` (`ImageCropImage.ts`):** Поддержка `File` и `ArrayBuffer` через `ImageInclude.is(...)` вместо `isFilled(...)`.
- **`P1` (`ImageCropImage.ts`):** Отслеживание `lastImage` и синхронизация `loading`/`aspectRatio` при смене `props.image` между `constructor` и `onMounted`.
- **`P1` (`ImageCropImage.ts`):** Защита от устаревшего `aspectRatio` при запоздалом `onLoad` после очистки `props.image` и при невалидных размерах через `toAspectRatio(event)`.
- **`P2` (`ImageCrop.ts`):** Ленивая проверка `progress.canCreate` (`hasInstance('cropImage') ? ... : ImageInclude.is(this.props)`).
- **`P2` (`ImageCrop.ts`):** Ленивый коллбэк `onLoad: (event: ImageEventData) => this.i('cropImage').onLoad(event)` в `image.parameters`.
- **`P2` (`ImageCrop.ts`):** Добавление `aria-busy="true"` в `get aria()` на время загрузки изображения.
- **`P2` (`ImageCropImage.ts`):** Канонический порядок членов и методов, удаление неиспользуемого `isFilled`, выделение `resetState` и `toAspectRatio`.
- **`P2` (`ImageCropDesign.tsx`):** Переход на чистые `import type` для `./props` и `./types`.
- **`P2` (`ImageCropInclude.ts`):** Дженерик `ComponentIncludeAbstract` выровнен на `ImageCropProps`; поля `protected override readonly` отсортированы по алфавиту.
- **`P3` (`style.scss`):** Добавлен завершающий перевод строки в конце файла.
- **Тесты (`__tests__/`):** Создан `testWarnings.ts`, расширены `ImageCrop.unit.test.ts`, `ImageCropImage.test.ts`, `ImageCrop.test.ts` (включая parent `v-model` loop), `ImageCropDesign.test.ts` (проверка `initClasses`, `initExpose`, `elementHtml.value`), `ImageCropInclude.test.ts` и `ImageCrop.ssr.test.ts` (`ServerStorage.init`).

---

## 3. Detailed Findings & Bugs

### Вспомогательные файлы и обёртка D1
- **`basicTypes.ts`:** Контракты `ImageCropComponentInclude`, `ImageCropPropsInclude`, `ImageCropEmitsInclude` соответствуют правилам `ai-memory.md` #12.
- **`props.ts`:** Метки `// :type [!]` и `// :default [!]` не изменены; `ImageCropPropsBasic` корректно пересекает `CropAreaPropsInclude`, `ImagePropsInclude` и `ModelProps<CropAreaCoordinator>`.
- **`types.ts`:** Метки `// :classes [!]` не изменены; `ImageCropSlots.default` возвращает `any` (`ai-developer.md` #9).
- **`index.ts`:** Реэкспортирует все 7 модулей конструктора.
- **`properties.json`:** Не изменялся (`needs_constructor_regen = false`, `needs_d1_ui_regen = false`). Содержит только внешний контракт (`width`, `#body`, `#image`, `#cropArea`, `#loading`, `~disabled`, `~readonly`).
- **`style.scss`:** ✅ Исправлен (`P3`) — добавлен завершающий `\n` и `overflow-x: clip;` для исключения горизонтального переполнения от выступов ручек `CropArea` на мобильных разрешениях. Использует `@use "@dxtmisha/styles/properties" as ui;`, `ui.flexCenter`, `ui.v('??sys-*')`, `@include ui.disabled`.
- **`packages/d1/src/components/Ui/ImageCrop/`:** Полностью синхронизирован с конструктором (`D1ImageCrop.vue`, `properties.json`, `props.ts`, `styleToken.scss`, `index.ts`); дефектов не обнаружено.

### Передано в `shared_fixes_needed` (вне области изоляции `ImageCrop`)
- ✅ **Закрыто Stage 4 (`packages/constructor/src/constructors/Image/ImageData.ts` + `Image.ts` + `ImageEvent.ts`):** Ошибка предзагрузки не-адаптивного URL теперь отслеживается через реактивный `error` / `isError()` и испускает `'error'` из `ImageEvent`; проверено в Chrome, Firefox и WebKit (`TC-BND-005` — ✅).
- ↪️ **`P1` (`packages/constructor/src/constructors/InputFileItem/InputFileItem.ts:229`):** Передаёт `coordinator: this.i('crop').coordinator` в `ImageCropInclude`, тогда как `ImageCropPropsBasic` принимает `value` / `modelValue` (начальные координаты кадрирования теряются). Следует заменить `coordinator` на `value`.
- ℹ️ **Примечание по доступности смежного конструктора (`CropArea`):** В `packages/constructor/src/constructors/CropArea/style.scss` базовый `handleSize` задан ниже 24×24px, однако в D1 переопределён на `2rem` (`32px`), что проходит WCAG 2.2 SC 2.5.8.
