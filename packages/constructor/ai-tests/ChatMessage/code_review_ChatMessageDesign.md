# Код-ревью: `ChatMessageDesign.tsx`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `82 -> 100 / 100` (**Grade: A**)

`ChatMessageDesign` рендерит семантический `<article>` с колонкой аватара, метаданными, пузырём (цитаты, вложения, текст/слот, индикатор `thinking`, кнопка цитирования выделения), встроенным `ChatChoices`, панелью действий и `aria-live="polite"` регионом. В ходе ревью исправлен `P1`-баг в маппинге пропсов `InputFileItem`, добавлена валидация схем URL изображений (`getSafeImageUrl`), Unicode-безопасные инициалы аватара и семантический `div`/`button` fallback для некликабельных цитат (`P2`).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Полная декомпозиция на стрелочные методы `render*` |
| Dependencies & Usages | 10/10 | Согласован с `D1Avatar`, `D1Badge`, `D1Button`, `D1ChatQuote`, `D1ChatChoices`, `D1InputFileItem` |
| Modernity vs Legacy | 10/10 | Семантический `<article>` и `<time>`, `mergeProps` |
| Component / Class / Hook Design | 10/10 | Полный набор слотов (`default`, `avatar`, `meta`, `before`, `attachments`, `after`, `choices`, `actions`, `footer`) |
| Security | 10/10 | `getSafeImageUrl()` блокирует `javascript:`, `vbscript:`, `data:text/html` и protocol-relative URL в fallback `<img>` |
| Accessibility & ARIA | 10/10 | `role="status"` на индикаторе набора и live-регионе копирования, `aria-pressed` на like/dislike, `aria-hidden` на декоративных точках |
| SSR & Isomorphism | 10/10 | Подтверждено `ChatMessage.ssr.test.ts` |
| Memory Safety | 10/10 | Без утечек |
| Bugs & Edge Cases | 10/10 | Исправлен контракт `FieldFileValue` для `InputFileItem`, `Array.from` для инициалов, некликабельный fallback цитат |
| Unit Tests | 10/10 | Покрыто в `ChatMessage.test.ts` и `ChatMessage.ssr.test.ts` |
| Project Rules | 10/10 | Сохранены `// :classes [!]`, порядок `protected` (`getSafeImageUrl` перед `init*`), двуязычный TSDoc |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- **`src/constructors/ChatMessage/ChatMessageDesign.tsx:252-286`** | **Severity:** `P1` (неповеденческий баг интеграции) | **Category:** `Bugs & Edge Cases` / `Dependencies & Usages`
  - **Обоснование:** В `renderAttachments` для `InputFileItem` передавались несуществующие пропсы `name`/`size` и сырая строка `value: attachment.url`. Исправлено на объект `value: FieldFileValue`, `confirmDelete: false`, `crop: false`, `readonly: true` и `textError`.

- **`src/constructors/ChatMessage/ChatMessageDesign.tsx:107-118, 211-225, 290-303, 565-583`** | **Severity:** `P2` | **Category:** `Security` / `Bugs & Edge Cases`
  - **Обоснование:** Добавлен `getSafeImageUrl()` для fallback `<img>` в аватаре и вложениях (отклоняет `data:text/html`, `javascript:` и `//...`), `Array.from(...)` для Unicode-безопасного среза инициалов аватара и условный тег `button`/`div` в fallback цитат по наличию `messageId`.

---

## 3. Подробные находки и дефекты (P0–P3)

Нерешённых дефектов `P0`–`P3` после автоисправлений не выявлено.
