# Отчёт регрессионного визуального и функционального тестирования: Chat Suite

## 1. Резюме запуска

- **Тестируемые компоненты**: `D1ChatQuote`, `D1ChatChoices`, `D1ChatComposer`, `D1ChatMessage`, `D1Chat` (`@dxtmisha/constructor` + `@dxtmisha/d1` + `@dxtmisha/demo`).
- **Маршруты**: `http://localhost:3000/component-chat-quote`, `/component-chat-choices`, `/component-chat-composer`, `/component-chat-message`, `/component-chat`.
- **Дата и время**: `2026-12-30 11:47–11:59 +07:00`.
- **Среда**: macOS, встроенный Chromium (Webview), вьюпорты `1280×800` (desktop Light/Dark/RTL) и `375×812` (mobile).
- **Покрытие**: **14 / 14** сценариев выполнено и пройдено (`✅ 14`, `❌ 0`, `⚠️ 0`, `⏭️ 0`).
- **Ограничения окружения**:
  - Cross-engine матрица (Firefox / WebKit) и **iOS Simulator** в этом регрессионном прогоне не запускались (проверено в Chromium Webview; рекомендуется отдельный прогон в Firefox/WebKit/iOS Simulator перед релизом).
- **Найденный и исправленный в ходе прогона регрессионный дефект**:
  - На первом проходе `TC-VIS-001` выявил растягивание standalone `D1ChatQuote` (`inline`) на всю ширину (`1265px`) в `flex-direction: column` и до `68px` по высоте в `Palettes` (`flex-direction: row`) из-за `@include ui.fluid`.
  - Исправлено в [ChatQuote/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatQuote/style.scss) (`width: fit-content; height: fit-content;` для `&--inline`), пересобран `@dxtmisha/d1` и повторно проверено в браузере (`PASS`).

## 2. Матрица результатов

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Компактный размер и обтекание inline `D1ChatQuote` (после фикса) | ✅ | Basic Usage inline: `242.34×20px` (кнопка удаления `16×16px`); Palettes (`Blue` `149.86×20px`, `Emerald` `171.61×20px`, `Violet` `158.23×20px`) рядом с `Amber` (`133.71×68px`) больше не растягиваются. | [final_step_88.png](file:///Users/tung/.gemini/antigravity/brain/262e3bc5-9373-41f5-844c-65c40597f73d/browser_evidence/dd260808-f5a5-415a-b6e2-62658375b9d3/final_step_88.png) |
| `TC-VIS-002` | Карточка `D1ChatChoices` (рамка, многострочность, `inverseOnSurface`, Dark `zinc`) | ✅ | Карточка `1265×304px` с вертикальными строками `1231px`, мягкий светлый `#f8fafc` в Light и глубокий `zinc-950` на фоне `zinc-800` в `.d1-dark`. | Проверено в браузере |
| `TC-VIS-003` | `D1Progress` static (64%) и inline-чип в `D1ChatComposer` | ✅ | Круговой прогресс `24×24px` (`y: 737.07`) точно по центру строки `40px` (`y: 729.07`); inline-чип `242.34×20px` в одну линию с текстом в Light и Dark (`zinc`). | Проверено в браузере |
| `TC-VIS-004` | Скелетон и Dark mode (`zinc`) в `D1ChatMessage` | ✅ | Скелетон аватара, мета-строки и пузыря ровный, не перекошен; тёмная карточка использует графитовый `zinc`. | Проверено в браузере |
| `TC-VIS-005` | Начальный скролл внизу, `statusBar` в `layout="feed"`, Dark `zinc` и RTL в `D1Chat` | ✅ | AI и Operator чаты открываются внизу; `.d1-chat__statusBar` (`x: 224.5, w: 816px`) точно совпадает с `.d1-chat__footer` (`x: 224.5, w: 816px`); `.d1-dark` использует `zinc` (`#27272a`); RTL зеркалирует без переполнения. | [final_step_50.png](file:///Users/tung/.gemini/antigravity/brain/262e3bc5-9373-41f5-844c-65c40597f73d/browser_evidence/dd260808-f5a5-415a-b6e2-62658375b9d3/final_step_50.png) |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Интерактив и сброс `D1ChatQuote` | ✅ | `Click count: 1`, `Remove count: 1`, переключение Inline (`20px`) <-> Block (`68px`) и `Reset` работают корректно. | — |
| `TC-INT-002` | Single/Multiple выбор и разблокировка `D1ChatChoices` | ✅ | Single -> `"status"` + блокировка всех 3 опций + `Unlock single prompt`; Multiple -> `["quotes","attachments"]` + `Confirm`. | — |
| `TC-INT-003` | Живой ввод слева и справа от чипа, удаление, сброс и `Stop` в `D1ChatComposer` | ✅ | Ввод справа (`" suffix"`) и слева (`"prefix2 prefix1 "`) через `ArrowLeft` сохраняет чип (`chipCount: 1`); удаление чипа `1 -> 0`, восстановление `1 -> 2`, `Stop` -> `Last event: stop`. | — |
| `TC-INT-004` | Copy/Like и переключение Layout/Status в `D1ChatMessage` | ✅ | `Last event: copy` и `feedback`; переключение `d1-chatMessage--layout--feed/bubbles` и `status--streaming/read` (`✓✓`) отрабатывает чисто. | — |
| `TC-INT-005` | Стриминг, `Stop`, `Reset AI demo` и подсказки в `D1Chat` | ✅ | `Simulate AI streaming` -> `Stop` (`ai:stop`) -> `Reset AI demo` (2 сообщения); подсказка в `empty-chat` (`0 -> 2` -> `Clear back to empty` -> `0`). | — |

### BND — Граничные случаи

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Многоязычные строки, узкий контейнер `320px` и RTL | ✅ | Контейнер `320px` (`229.66×20px` inline-чип) и `dir="rtl"` (`ai-chat: 1231px` внутри `1265px`) рендерятся без переполнения и обрывов. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Вьюпорт `375×812` на всех 5 маршрутах | ✅ | `html`/`body` = `360px`, `main` = `336px` (с учётом скроллбара), `0px` горизонтального переполнения на всех 5 страницах. | — |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Клавиатура, ARIA, фокус и цели касания | ✅ | `role="textbox"`, `aria-pressed`, `disabled`, навигация `ArrowLeft` через чип, возврат фокуса в редактор при удалении чипа, парные `forcedColorsFocus` на `ChatQuote` и `ChatChoices`, зона клика `24×24px` на кнопке удаления. | — |

### LOG — Консоль и сеть

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль браузера и сетевые запросы на всех 5 маршрутах | ✅ | `0` ошибок консоли, `0` failed network requests (`HTTP 200` на всех маршрутах). | — |

## 3. Инженерный и UX-аудит

- **Визуальная целостность**: После перевода `.d1-dark` на `zinc`, уменьшения inline-чипа `D1ChatQuote` до `20px` (`width/height: fit-content`), добавления инверсивного фона `inverseOnSurface` для `D1ChatChoices`, исправления центрирования `D1Progress` static и выравнивания `statusBar` в `layout="feed"`, все 5 компонентов визуально согласованы в Light, Dark и RTL.
- **Клавиатурная навигация (`Home`/`End`)**: Закрыто `P3`-улучшение в [ChatComposerEditor.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatComposer/ChatComposerEditor.ts) — `Home` переводит каретку до ведущего inline-чипа на первой строке, `End` — после завершающего inline-чипа на последней строке (покрыто юнит-тестом в `ChatComposer.test.ts`).

## 4. Журнал дефектов и регрессий

| ID | Дефект | Статус | Исправление и повторная проверка |
| --- | --- | --- | --- |
| `REG-001` | `TC-VIS-001` (P2): Standalone `D1ChatQuote` (`inline`) растягивался на 100% ширины в `flex-column` и до `68px` по высоте рядом с `block`-цитатой в `Palettes`. | ✅ Закрыт | Добавлены `width: fit-content; height: fit-content;` в [ChatQuote/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatQuote/style.scss), пересобран `packages/d1`, повторный прогон подтвердил `242.34×20px` и `20px` у всех 3 чипов Palettes. |
