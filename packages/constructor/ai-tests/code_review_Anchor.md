# Код-ревью сущности: `Anchor`

- **Директория:** `packages/constructor/src/constructors/Anchor/`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-21
- **Связанные пофайловые отчёты:**
  - [code_review_AnchorHref.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_AnchorHref.md) (`A — 100/100`, Fast Track)
  - [code_review_AnchorTo.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_AnchorTo.md) (`A — 99/100`, Fast Track)
  - [code_review_AnchorIcon.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_AnchorIcon.md) (`A — 100/100`, Fast Track)
  - [code_review_AnchorEvent.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_AnchorEvent.md) (`A — 100/100`, Fast Track)
  - [code_review_Anchor.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_Anchor.ts.md) (`A — 99/100`, Fast Track)
  - [code_review_AnchorDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_AnchorDesign.md) (`A — 99/100`, Fast Track)
- **Отчёт визуального тестирования:** [test-report.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Anchor/test-report.md) (**15 ✅ / 0 ⚠️ / 0 ❌**)
- **Статус:** **PASS (`A — 99/100`)**

---

## 1. Резюме и оценка качества

**Итоговая оценка сущности `@dxtmisha/constructor/Anchor`:** **A — 99 / 100** *(все `P1`, `P2` и `P3` исправлены и подтверждены в браузере)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое разделение на 6 логических файлов |
| Dependencies & Usages | A | `TooltipInclude`, `LabelInclude`, `TextInclude`, `AriaStaticInclude` |
| Modernity vs Legacy | A | `37/37` `<a>` используют `id`, `0/37` устаревший `name` |
| Component / Class / Hook Design | A | `AnchorIcon.resolveIcon()` устраняет дублирование |
| Security | A | XSS экранируется (`0` внедрённых `<img>`/`<script>`) |
| Accessibility & ARIA | A | `0/37` `aria-current` (SSR-безопасно); `0/21` лишних `tabindex` на `<a href>` |
| SSR & Isomorphism | A | `Anchor.ssr.test.ts` — `7/7` passed; `isDomRuntime()` в `goIsFocus` и `onMounted` |
| Memory Safety | A | Очистка таймеров и `cancelAnimationFrame` в `onUnmounted` |
| Bugs & Edge Cases | A | `AnchorHref.getLink()` сохраняет `location.search` |
| Unit Tests | A | `8/8` файлов, `61/61` тестов passed |
| Project Rules | A | `eslint` и `vue-tsc` (`constructor`) — `0` ошибок |

---

## 2. Применённые исправления

1. **`P1` ([Anchor.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Anchor/Anchor.ts#L123-L129)):** убран `aria-current` для обычных якорей (`return {}`, без SSR hydration mismatch).
2. **`P2` ([Anchor.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Anchor/Anchor.ts#L140-L185)):** заменён устаревший `name` на `id` в `binds` и `bindsHide` (`37/37` `id`, `0/37` `name`).
3. **`P2` ([AnchorHref.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Anchor/AnchorHref.ts#L82-L84)):** `getLink()` теперь включает `location.search`.
4. **`P2` ([Anchor.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Anchor/Anchor.ts#L152-L162)):** `tabindex: 0` оставлен только в ветке `isCopy: true` (`0/21` лишних `tabindex` на `<a href>`).
5. **`P3`:** добавлен `event.code === 'Space'` в [AnchorEvent.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Anchor/AnchorEvent.ts#L92-L100), вынесен `AnchorIcon.resolveIcon()` в [AnchorIcon.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Anchor/AnchorIcon.ts#L22-L38), выделен `isHashMatch()` с `isDomRuntime()` для `goIsFocus` и `onMounted` в [Anchor.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Anchor/Anchor.ts#L204-L250).
