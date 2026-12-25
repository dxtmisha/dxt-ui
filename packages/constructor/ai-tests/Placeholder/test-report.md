# Placeholder — Полный регресс 25.12.2026, 18:33–18:36 UTC+7

[Сценарии](./test-cases.md) · [Ревью конструктора](../code_review_Placeholder.md) · [Ревью сборки](../code_review_PlaceholderDesign.md) · [Chrome](./chromium.json) · [Firefox](./firefox.json) · [WebKit](./webkit.json)

## 1. Краткое резюме

- **Цель и URL:** `Placeholder` ([Placeholder.ts](../../src/constructors/Placeholder/Placeholder.ts), [PlaceholderDesign.tsx](../../src/constructors/Placeholder/PlaceholderDesign.tsx), [ActionsInclude.ts](../../src/constructors/Actions/ActionsInclude.ts), [Actions/style.scss](../../src/constructors/Actions/style.scss), [D1Placeholder.vue](../../../d1/src/components/Ui/Placeholder/D1Placeholder.vue)) на [DemoPlaceholderPage.vue](../../../demo/src/pages/components/DemoPlaceholderPage.vue) — `http://127.0.0.1:4173/component-placeholder`, локальные сборки `@dxtmisha/constructor` и `@dxtmisha/d1`.
- **Окружение:** macOS, Playwright + встроенный браузер, без авторизации, DPR 1. Проверены **Chrome 159.0.8154.113**, **Firefox 162.0.1**, **WebKit 27.2** в светлой и тёмной темах (`LTR` и `RTL`), вьюпорты `1920×1080` — `320×568`, масштаб `200%`, WCAG 1.4.12, `forced-colors: active`, `prefers-reduced-motion: reduce`, `axe-core` WCAG 2.2 AA; дополнительно проверен `/component-actions` (`50` блоков, `0` усечений).
- **Статические проверки:** `Vitest` — `4/4` файла (`12/12` тестов) для `Placeholder` и `14/14` для `ActionsInclude` (всего `38/38` файлов / `192/192` тестов по зависимым конструкторам `Placeholder`, `Actions`, `Alert`, `Dialog`, `Modal`, `ActionSheet`, `SnackbarItem`); `ESLint`, `tsc -p packages/constructor/tsconfig.json --noEmit` и `vue-tsc -p packages/demo/tsconfig.json --noEmit` — `0` ошибок.
- **Итог регрессии:** `10` сценариев (`30` прогонов по движкам): **7 ✅ / 3 ⚠️ / 0 ❌**. Открытых дефектов `❌` нет; исправление `TC-INT-002` подтверждено в светлой и тёмной темах, `RTL` и на ширине `320 px`.
- **Непроверенное / среда:** `iOS Simulator` (`xcrun simctl` / Xcode Simulator) отсутствует на этой машине; аппаратный тач не тестировался.

## 2. Матрица результатов

### VIS — Визуальное отображение и вёрстка

| ID | Сценарий | Статус | Фактический результат | Снимки |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Светлая тема, размеры, иконки и порядок слотов | ✅ | В Chrome, Firefox и WebKit `12` карточек отрендерены без клиппинга и усечения (`allTruncated: []`). Размеры иллюстраций: `112×112` (`sm`), `160×160` (`md`), `240×240` (`lg`). Иконка имеет `aria-hidden="true"`, иллюстрация с `alt` — `role="img"` + `aria-label="Empty folder illustration"`. Зазор `Retry`/`Settings` = `8 px`. Порядок `default -> description -> context -> actions` подтверждён | [Chrome](./screenshots/chromium-desktop.png) [Firefox](./screenshots/firefox-desktop.png) [WebKit](./screenshots/webkit-desktop.png) [Sizes](./screenshots/sizes.png) |
| `TC-VIS-002` | Тёмная тема и RTL (`dir="rtl"`) | ✅ | Переключение в тёмную тему работает во всех 3 движках. Контраст текста и кнопок выше порога WCAG 2.2 AA `4.5:1`: метки/описания и `Help Center` **11.68:1** (Light) / **9.46:1** (Dark), кнопка `Sign In` **6.09:1** (Light) / **11.01:1** (Dark). В `RTL` кнопки в `demo-placeholder-events` переставлены справа налево (`Sign In` `x=612.38`, `Help Center` `x=716.97`), горизонтального переполнения нет (`docOverflowX: false`) | [Dark](./screenshots/dark-mode.png) [Dark Events](./screenshots/dark-events.png) [Dark RTL](./screenshots/dark-rtl.png) [Dark RTL Events](./screenshots/dark-rtl-events.png) |

### INT — Функциональное поведение и состояния

| ID | Сценарий | Статус | Фактический результат | Снимки |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Клик, скрытие и показ действий, селектор размера | ✅ | Во всех 3 движках клик по `Sign In` формирует `actionsLite` (`value: "sign-in"`). `Hide Actions` удаляет `.d1-actions` (`buttonCount: 0`), `Show Actions` восстанавливает обе кнопки (`helpCenterVisible: true`, `signInVisible: true`). Селектор `sm`/`md`/`lg` обновляет текстовый индикатор `size` (особенность демо: 3 карточки ниже статичны) | — |
| `TC-INT-002` | Вторичное действие (`Help Center` / `actionsSecondary`) | ✅ | `.d1-actions` получает класс `d1-actions--align--right`. В DOM и визуально присутствуют обе кнопки без обрезки текста (`truncated: false`): `Help Center` (`110.67×48 px` Chrome/Firefox, `110.69×48 px` WebKit) и `Sign In` (`88.59×48 px` Chrome, `88.6×48 px` Firefox, `88.58×48 px` WebKit). Клик, `Enter` и `Space` по `Help Center` во всех 3 движках вызывают `actionsLite` с `{"eventType":"click","value":"help","type":"click"}`. На ширине `320 px` обе кнопки помещаются рядом без переноса и усечения | [Chrome Events](./screenshots/chromium-events.png) [Firefox Events](./screenshots/firefox-events.png) [WebKit Events](./screenshots/webkit-events.png) [Mobile Events](./screenshots/mobile-events.png) |

### BND — Граничные случаи и безопасность

| ID | Сценарий | Статус | Фактический результат | Снимки |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустой блок, нули, Unicode, XSS-строки, 280 px | ✅ | `demo-placeholder-empty` — пустой контейнер (`376.67×192 px`, без `aria-labelledby`/`aria-describedby`). `demo-placeholder-zero` отображает оба `0`. `demo-placeholder-unicode` экранирует `<script>` и `<img onerror>` как текст (`xssScripts: 0`). `demo-placeholder-narrow` (`246 px` внутри `280 px`) переносит длинное слово без `scrollWidth > clientWidth` во всех 3 движках | [Boundary](./screenshots/boundary.png) |

### RSP — Адаптивность и масштабирование

| ID | Сценарий | Статус | Фактический результат | Снимки |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Вьюпорты `1920`, `1440`, `1024`, `768`, `375`, `320 px` | ✅ | Во всех `18` комбинациях (`6` вьюпортов × `3` движка) `documentElement.scrollWidth === innerWidth`, переполнение карточек `0`, клиппинг кнопок `0` | [Chrome 320](./screenshots/chromium-mobile.png) [Firefox 320](./screenshots/firefox-mobile.png) [WebKit 320](./screenshots/webkit-mobile.png) [Mobile Events](./screenshots/mobile-events.png) |
| `TC-RSP-002` | Масштаб `200%` и WCAG 1.4.12 Text Spacing | ✅ | Chrome при `zoom: 2` (`1280×720`): ширина контента `640 px <= 1280 px`, переполнения нет. При принудительном интервале текста WCAG 1.4.12 (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`, `p margin-bottom: 2em`) во всех 3 движках `docOverflowX: false`, `narrowCardOverflowX: false` | [Zoom 200%](./screenshots/zoom-200.png) |

### A11Y — Доступность и клавиатура

| ID | Сценарий | Статус | Фактический результат | Снимки |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Клавиатура, фокус `:focus-visible`, цели и ARIA ID | ⚠️ | Все `aria-labelledby`/`aria-describedby` ведут на реальные узлы DOM. Видимые кнопки `≥ 80×48 px` (`Help Center` `110.67×48 px`, `Sign In` `88.59×48 px` — WCAG 2.5.8 `≥ 24×24 px`). В Chrome, Firefox и WebKit `Tab` / `Option+Tab` переходит с `Help Center` на `Sign In`, `Shift+Tab` / `Option+Shift+Tab` возвращает фокус на `Help Center`, `Enter` и `Space` активируют обе кнопки, `:focus-visible` рисует `4px solid rgba(30, 64, 175, 0.72)`. В macOS WebKit обычный `Tab` без Full Keyboard Access уходит на `BODY` (`Option+Tab` работает) | — |
| `TC-A11Y-002` | `axe-core` WCAG 2.2 AA, `forced-colors` и `reduced-motion` | ⚠️ | **Критичных `violations` на `.d1-placeholder` = `0`** (на уровне страницы демо есть `document-title`). **`axe-core` отметил `aria-prohibited-attr` (`incomplete`, `serious`) на `11` заполненных карточках в обоих темах и 3 движках** (`P2`: у `<div>` с `aria-labelledby` нет `role`). `color-contrast` (`incomplete: bgOverlap` из-за `.d1-ripple`) подтверждён расчётом (`≥ 6.09:1` для кнопок, `≥ 9.46:1` для текста). При `forced-colors: active` фокусная рамка `4px` видна; залитые кнопки `D1Button` без `border` (зона `D1Button`). Анимаций в `Placeholder` нет | [Forced Colors](./screenshots/forced-colors.png) |

### LOG — Консоль, сеть и жизненный цикл

| ID | Сценарий | Статус | Фактический результат | Снимки |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, сеть, `Unmount/Mount` и оффлайн | ⚠️ | `Unmount Placeholder` → `Mount Placeholder` и оффлайн-переключение `Hide/Show Actions` проходят чисто во всех 3 движках. Ошибок консоли, `pageError` и сбоев сети во всех 3 движках = `0` (включая Firefox). Единственное предупреждение — `Quirks Mode` у HTML-корня демо (отсутствует `<!DOCTYPE html>`) | — |

## 3. Инженерный и UX-аудит

- **Подтверждённое исправление:** `ActionsInclude.isSecondary` + `align: 'right'` в `Placeholder.ts` и `flex-basis: 0` для `.d1-actions__spacer` в `Actions/style.scss` полностью восстановили видимость, доступность и читаемость `actionsSecondary` во всех браузерах, темах, RTL и на мобильной ширине `320 px`, не нарушив выравнивание `Actions` на `/component-actions` (`50` блоков, `0` усечений).
- **Остаточные неблокирующие наблюдения (`P2`/`P3` компонента и окружения):**
  1. **`P2` (ARIA):** корневой `<div>` с `aria-labelledby`/`aria-describedby` не имеет `role` (`aria-prohibited-attr` в `axe-core`).
  2. **`P3` (DOM/CSS):** обёртка `PlaceholderDesign.tsx` и дочерний `D1Image` разделяют `.d1-placeholder__image`.
  3. **Окружение демо и `D1Button`:** в `DemoPlaceholderPage.vue` кнопки `sm`/`md`/`lg` обновляют только счётчик `size`, `handleActions` отображает только последний эмит (`actionsLite`), у `Lifecycle Ready` нет `data-testid`, корень демо без `<title>` и `<!DOCTYPE html>`, а незафокусированные primary-кнопки `D1Button` в `forced-colors` не имеют `border`.

## 4. Лог регрессии (`TC-INT-002`)

- **`TC-INT-002` — Закрыт (`✅`, полный регресс 25.12.2026, Chrome 159 / Firefox 162 / WebKit 27.2):**
  - *Было:* `Help Center` имел `display: none` (`0×0 px`) из-за принудительного `align: 'center'` в `Placeholder.ts`. После первого исправления на `align: 'right'` проявилось 1 px усечение (`"Help Cent..."`, `"Sign ..."`) из-за `flex-basis: 1px` у `.d1-actions__spacer` внутри сжимающегося flex-контейнера `Placeholder`.
  - *Стало:* [Placeholder.ts#L54](../../src/constructors/Placeholder/Placeholder.ts#L54) (`ActionsInclude.isSecondary(this.props) ? 'right' : 'center'`) + [Actions/style.scss#L14](../../src/constructors/Actions/style.scss#L14) (`flex-basis: 0`) — обе кнопки видны полностью (`110.67×48 px` и `88.59×48 px`), `truncated: false`, работают в Light/Dark, `RTL`, на `320 px` и с клавиатуры (`Tab`/`Shift+Tab`/`Enter`/`Space`) во всех 3 движках.
