# Код-ревью: `VideoControls.ts`

## 1. Итоговая оценка и сводка

- **Итоговая оценка**: **A (98 / 100)** *(начальная: 92 / 100 → после автоисправлений: 98 / 100)*
- **Файл**: `packages/constructor/src/constructors/Video/VideoControls.ts`
- **Статус**: Fast Track (0 нерешённых `P0`, 0 нерешённых `P1`)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Наследует `DesignLifecycleDelayAbstract<'autohide'>`, все зависимости через lazy-геттеры |
| Dependencies & Usages | A | Чистые `import type` на `VideoEngine` и `TextInclude`, без жёстких связей |
| Modernity vs Legacy | A | Реактивная синхронизация `watch` в `onMounted` через `registerWatch` |
| Component / Class / Hook Design | A | Полная инкапсуляция биндингов кнопок и логики автоскрытия |
| Security | A | Нет работы с небезопасным HTML/URL |
| Accessibility & ARIA | A | Все кнопки имеют локализованные `aria-label` и `aria-pressed` |
| SSR & Isomorphism | A | Без прямого доступа к браузерным глобалам в конструкторе |
| Memory Safety | A | Таймер `'autohide'` и `watch` автоматически очищаются `DesignLifecycleDelayAbstract.stopAll()` |
| Bugs & Edge Cases | A | Устранено лишнее сбрасывание `isFocused` при переходе фокуса между соседними кнопками и исправлен вызов PiP |
| Unit Tests | A | Покрыто `VideoControls.test.ts` с fake timers |
| Project Rules | A | Без сокращений, строгая типизация, двуязычный JSDoc |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

1. **`VideoControls.ts:219-234` (`P2` — UX / Edge Cases)**: `onFocusOut` сбрасывал `isFocused` и перезапускал таймер автоскрытия даже при переходе фокуса (`Tab`) между двумя соседними кнопками внутри самой панели управления.
   ```diff
   -  readonly onFocusOut = (): void => {
   +  readonly onFocusOut = (event?: FocusEvent): void => {
   +    if (
   +      event?.currentTarget instanceof Element
   +      && event.relatedTarget instanceof Node
   +      && event.currentTarget.contains(event.relatedTarget)
   +    ) {
   +      return
   +    }
   ```
2. **`VideoControls.ts:346-352` (`P1` — Bugs & Edge Cases)**: Кнопка `pictureInPictureButtonBinds` вызывала `engine.requestPictureInPicture()` вместо `engine.togglePictureInPicture()`.

## 3. Подробные замечания и дефекты (`P0`–`P3`)

- **`P0` / `P1` / `P2` (нерешённые)**: отсутствуют.
- **`P3`**: Замечаний нет.
