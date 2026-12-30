# Код-ревью сущности: `Video` (`@dxtmisha/constructor` + `@dxtmisha/d1`)

## 1. Итоговая оценка и сводка

- **Итоговая оценка**: **A (99 / 100)** *(начальная: 87 / 100 → после автоисправлений: 99 / 100)*
- **Область**: `packages/constructor/src/constructors/Video/` (8 файлов с логикой + вспомогательные `basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss`, `index.ts`) и обёртка `packages/d1/src/components/Ui/Video/` (`D1Video.vue`, `properties.json`, `styleToken.scss`)
- **Статус**: Fast Track (0 нерешённых `P0`, 0 нерешённых `P1`)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чёткая декомпозиция: `VideoEngine`, `VideoControls`, `VideoKeyboard`, `VideoTimeline`, `VideoOverflow`, `VideoInclude`, `Video`, `VideoDesign` |
| Dependencies & Usages | A | Чистый поток зависимостей `@dxtmisha/video -> VideoEngine -> Video -> VideoDesign -> D1Video`, без циклов |
| Modernity vs Legacy | A | Vue 3.5+, `DesignLogicAbstract`, `DesignLifecycleDelayAbstract`, пулированный `ResizeObserverInstance`, логические CSS-свойства |
| Component / Class / Hook Design | A | Единый контракт для прямого видео (кастомная панель) и 20 сторонних хостингов (нативные контролы + программный API / безопасный embed) |
| Security | A | Нулевое использование `v-html`, проверка протоколов и санитизация атрибутов в `@dxtmisha/video` |
| Accessibility & ARIA | A | Полная клавиатурная навигация, `role="region"`, `role="alert"`, `title` на `<iframe>`, защита `[role="slider"]`, `forced-colors`, `prefers-reduced-motion` |
| SSR & Isomorphism | A | Проверено в Node-среде (`Video.ssr.test.ts`), детерминированная разметка без DOM-утечек |
| Memory Safety | A | Очистка контроллера, таймеров автоскрытия, `ResizeObserver` и `document` `fullscreenchange` |
| Bugs & Edge Cases | A | Все найденные в ходе пофайлового ревью `P1`/`P2`-дефекты устранены на месте и покрыты тестами |
| Unit Tests | A | 10 файлов тестов в `constructor/Video` (33 теста) + 12 файлов в `@dxtmisha/video` (68 тестов) + 11 Storybook-тестов |
| Project Rules | A | Строгое соблюдение разделения слоёв `style.scss` / `D1Video/properties.json`, системных меток `// :* [!]`, `TextInclude`, двуязычного JSDoc |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

Сводка по исправлениям, применённым в рамках пофайлового ревью (подробные диффы — в отчётах `code_review_Video*.md`):

1. **`VideoInclude.ts` (`P1`)**: добавлен `toBinds()` для проброса `props.video -> src`.
2. **`VideoEngine.ts` (`P1`)**: полный сброс `status`/`errorData`/метрик воспроизведения в `resolveMetadataOnly()` при смене источника; добавлен `togglePictureInPicture` и защита `dismissPreviewAndPlay()`.
3. **`VideoKeyboard.ts` (`P1`/`P2`)**: исключён перехват клавиш на `[role="slider"]` (`D1Slider`), `[role="menuitem"]`, `[role="menu"]`; добавлен `/* #__PURE__ */` на `new Set`; валидация `seekStep`/`volumeStep`.
4. **`VideoTimeline.ts` (`P2`)**: защита от лишнего `seek` без сдвига и от повторного `setVolume` при `inputLite` + `changeLite`.
5. **`VideoControls.ts` (`P1`/`P2`)**: переключение на `togglePictureInPicture`; предотвращён сброс `isFocused` при переходе фокуса между соседними кнопками панели.
6. **`VideoOverflow.ts` (`P1`)**: переключение на `togglePictureInPicture` в `onMenuSelect`.
7. **`Video.ts` (`P2`)**: переиспользование `isSkeletonActive()` в `classes`; привязка `slotData.togglePictureInPicture`.
8. **`VideoDesign.tsx` (`P2`)**: добавлены `role="alert"` в `renderError()` и гарантированный `title` на `<iframe>` в `renderEmbed()`.
9. **`VideoEngine.ts` и `D1Video.vue` (`P3`)**: исключён повторный `VideoProviders.detect()` через передачу `provider: this.props.provider ?? providerName` в `buildOptions()`, убраны избыточные `computed`-обёртки статичных объектов `compMod` в `D1Video.vue`.

### Аудит вспомогательных файлов и `D1Video`
- **`props.ts` / `types.ts` / `basicTypes.ts` / `index.ts`**: типы строго разделены (`VideoConstructors` в `Video.ts`, `*Include` типы в `basicTypes.ts`, слоты с возвращаемым `any`, системные метки `// :type [!]`, `// :default [!]`, `// :classes [!]` не нарушены, `VideoInclude` экспортируется из `index.ts`).
- **`style.scss` и `D1Video/properties.json` / `styleToken.scss`**: строгое разделение структуры и токенов; логические свойства `inset-inline-*`, `padding-inline`, `margin-inline` обеспечивают RTL; `D1Video` использует только токены дизайн-системы, унифицированные `32px`-пилюли, `4px → 8px` компактную шкалу перемотки с областью нажатия `12px` сразу под кнопками.
- **`D1Video.vue`**: чистое подключение через `VideoDesign`, `defineRender`, `defineSlots<VideoSlots>()`, `defineExpose(design.expose())`, тёмная сцена `d1-dark` и проброс `d1-palette--*` на `controls`.

## 3. Подробные замечания и дефекты (`P0`–`P3`)

- **`P0` / `P1` / `P2` / `P3` (нерешённые)**: отсутствуют (в `VideoOverflow.ts` константные ширины `ACTION_WIDTHS`/`TIME_WIDTH` оставлены намеренно для детерминированного SSR без layout thrashing).
- **Связанные пофайловые отчёты**: `code_review_VideoEngine.md`, `code_review_VideoControls.md`, `code_review_VideoKeyboard.md`, `code_review_VideoTimeline.md`, `code_review_VideoOverflow.md`, `code_review_VideoInclude.md`, `code_review_Video.md`, `code_review_VideoDesign.md`.
