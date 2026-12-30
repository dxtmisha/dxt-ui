# Код-ревью: `VideoEngine.ts`

## 1. Итоговая оценка и сводка

- **Итоговая оценка**: **A (100 / 100)** *(начальная: 79 / 100 → после автоисправлений: 100 / 100)*
- **Файл**: `packages/constructor/src/constructors/Video/VideoEngine.ts`
- **Статус**: Fast Track (0 нерешённых `P0`, 0 нерешённых `P1`)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чистое разделение метаданных (SSR) и живого монтирования (`mountLiveController`), защита ревизиями (`mountRevision`) |
| Dependencies & Usages | A | Использует `@dxtmisha/video` и `DesignLifecycleAbstract`, без циклических зависимостей |
| Modernity vs Legacy | A | Vue 3 `ref`/`computed`/`watch` внутри `onMounted`, `registerWatch` |
| Component / Class / Hook Design | A | Единый источник правды для моделей, авто-определение хостингов и стандартных контролов |
| Security | A | Безопасные дескрипторы без `v-html`, санитизация на уровне `@dxtmisha/video` |
| Accessibility & ARIA | N/A | Обрабатывается в `Video.ts`, `VideoControls.ts`, `VideoTimeline.ts` |
| SSR & Isomorphism | A | Все обращения к `document` и `fetchPosterUrl` защищены `isDomRuntime()` |
| Memory Safety | A | `disposeController()` снимает все подписки и вызывает `destroy()`, `onUnmounted` снимает `fullscreenchange` |
| Bugs & Edge Cases | A | Исправлены 2 `P1`-дефекта (устаревшее состояние ошибки при смене `src`, отсутствие `togglePictureInPicture`) |
| Unit Tests | A | Покрыто `VideoEngine.test.ts` (включая регрессию восстановления из ошибки) |
| Project Rules | A | `/* #__PURE__ */ Object.freeze`, двуязычный JSDoc, без сокращений и `any` |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

1. **`VideoEngine.ts:766-785` (`P1` — Bugs & Edge Cases)**: При смене `src` с невалидного источника (`status = 'error'`, `errorData`) на валидный источник (особенно в режиме `preview: true`) `resolveMetadataOnly()` не сбрасывал `status`, `errorData`, `currentTime`, `duration`, `buffered` и `statusBeforeBuffering`, из-за чего поверх валидного видео оставался экран ошибки.
   ```diff
    protected resolveMetadataOnly(): void {
      this.disposeController()
   +  this.status.value = 'idle'
   +  this.errorData.value = undefined
   +  this.currentTime.value = 0
   +  this.duration.value = 0
   +  this.buffered.value = 0
   +  this.statusBeforeBuffering = 'paused'
   ```
   - **Тест**: добавлен кейс восстановления в `VideoEngine.test.ts`.
2. **`VideoEngine.ts:624-652` (`P1` — Bugs & Edge Cases)**: Отсутствовал метод `togglePictureInPicture`, из-за чего повторное нажатие кнопки PiP вызывало `requestPictureInPicture()` и не могло выйти из режима; также `dismissPreviewAndPlay()` мог повторно вызывать `play()` после `autoplay` или после размонтирования.
   ```diff
   +  readonly togglePictureInPicture = async (): Promise<void> => {
   +    if (isDomRuntime() && document.pictureInPictureElement) {
   +      await this.exitPictureInPicture()
   +    } else {
   +      await this.requestPictureInPicture()
   +    }
   +  }
   ```
   - **Тест**: проверено в `VideoOverflow.test.ts` и `VideoControls.test.ts`.

3. **`VideoEngine.ts:741` (`P3` — Light Optimization)**: В `buildOptions()` передан `provider: this.props.provider ?? providerName`, чтобы исключить повторный вызов `VideoProviders.detect()` внутри `new VideoController(...)`.

## 3. Подробные замечания и дефекты (`P0`–`P3`)

- **`P0` / `P1` / `P2` / `P3` (нерешённые)**: отсутствуют.
