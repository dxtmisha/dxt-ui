# Спецификация визуального и функционального тестирования: `Page` (`D1Page`)

- **Целевой компонент:** `D1Page` (`packages/d1/src/components/Ui/Page/D1Page.vue`) ← `Page` (`packages/constructor/src/constructors/Page/`) ← `Block` (`packages/constructor/src/constructors/Block/`)
- **URL демо-стенда:** `http://127.0.0.1:4175/component-page`
- **Демо-страница:** `packages/demo/src/pages/components/DemoPagePage.vue`
- **Матрица браузеров:**
  - Google Chrome (Blink, Playwright `{ channel: 'chrome' }`) — полная матрица, `axe-core`, контрастность WCAG 1.4.3, `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12, адаптивность `1920×1080`..`320×568`
  - Mozilla Firefox (Gecko, Playwright) — Light/Dark/RTL, ключевые интеракции, адаптивность, консоль/сеть
  - WebKit (Playwright) — Light/Dark/RTL, ключевые интеракции, адаптивность, консоль/сеть
- **Примечание:** iOS Simulator (`xcrun simctl`) проверяется отдельно при наличии в окружении.
- **Примечание по обёртке демо:**
  - В Firefox предсуществует системное предупреждение Quirks Mode из `packages/demo/index.html`.
  - В оболочке демо-страницы `D1Group` (`h4`) внутри `D1Page` (`h1`) вызывает предсуществующее нарушение `axe-core` `heading-order`.
  - Внутри самого компонента `D1Page` требуется **`0` нарушений `axe-core`** в Light и Dark темах.
- **Примечание по применимости:** `Page` — семантический контейнер верхнего уровня без редактируемых `<input>`, без `v-model`, без сетевых запросов и без сложных keyframe-анимаций. Соответственно, CDP IME-композиция и покадровый rAF-анализ не применимы и не заменяют проверки переключений состояний (`iconTurn`, `iconHide`, `selected`, `area`, `tag`, `tagHeader`, `v-if`).

---

## Матрица покрытия контракта

| Возможность / свойство / слот | Значения / поведение | Кейсы |
|---|---|---|
| Значения по умолчанию | `tag='main'`, `tagHeader='h1'`, `area='page'` | `TC-VIS-001`, `TC-INT-001`, `TC-INT-004` |
| `headline`, `label`, `caption`, `description` | Строка, `0`, `-42`, `99.95`, `-12.5`, пустая строка, пробелы, Unicode, длинная строка | `TC-VIS-001`, `TC-BND-001`, `TC-BND-002` |
| `labelId`, `descriptionId`, `headerAttrs.labelId` | Пользовательские ID, автогенерация ID, fallback через `headerAttrs.labelId` | `TC-INT-001`, `TC-A11Y-003` |
| `tag`, `tagHeader` | `main`/`section`/`article`/`div`/`aside` и `h1`..`h6` | `TC-INT-001` |
| `icon`, `iconTurn`, `iconHide`, `iconDir`, `iconPalette`, `iconAttrs`, `selected` | Строка, объект `{ icon, iconActive, palette }`, `null`, переключение состояний | `TC-VIS-003`, `TC-VIS-004`, `TC-INT-002` |
| `captionDecorative`, `headerAttrs` | Декоративная подпись, слияние `class`/`labelId`/`label` | `TC-VIS-004`, `TC-INT-002`, `TC-A11Y-003` |
| `area` | `page`, `block`, `compact` + каскадирование в `D1Area` (`#trailing` → `#header`) | `TC-INT-004` |
| Слоты | `#headline`, `#label`, `#caption`, `#trailing`, `#description`, `#default` | `TC-VIS-005`, `TC-INT-003` |
| Составные интеграции | `D1Badge` в `#trailing`, `D1Bleed` + `D1Alert` в `#default` | `TC-VIS-006` |
| Граничные значения и безопасность | Пустой компонент, пустые строки, пробелы, body-only, `0`, числа, Unicode/emoji, XSS, `280px` | `TC-BND-001`..`TC-BND-003` |
| Жизненный цикл | `v-if` размонтирование и повторное монтирование | `TC-BND-004` |
| Темы, направления, адаптивность, A11Y | Light, Dark, RTL, `1920×1080`..`320×568`, `axe-core`, контраст, клавиатура, reduced motion, forced colors, text spacing | `TC-VIS-001`..`003`, `TC-RSP-001`..`002`, `TC-A11Y-001`..`004` |
| Здоровье рантайма | Консоль, `pageerror`, сеть во всех 3 движках | `TC-LOG-001` |

---

## VIS — Визуальный рендеринг

### [TC-VIS-001] Light Theme и полная анатомия `D1Page` по умолчанию
- Приоритет: P0
- Окружение: Chrome / Firefox / WebKit, `1440×900`, светлая тема
- Предусловия: Страница полностью загружена (`networkidle`, `document.fonts.ready`).
- Шаги: Проверить `[data-testid="demo-page-full"]`, размеры, отсутствие переполнения, шрифты, цвета, наличие `.d1-page__body`, `.d1-page__headline`, `.d1-page__header`, `.d1-page__description`, иконки `shield` и `<p>` в `#default`.
- Ожидаемый результат: Корневой тег `MAIN`, заголовок `H1`, все элементы читаемы, выровнены, без клиппинга и переполнения (`scrollWidth <= clientWidth`).
- Доказательства: `screenshots/TC-VIS-001-chrome-light-1440x900.png`, `screenshots/TC-VIS-001-chrome-full-closeup.png`.

### [TC-VIS-002] Dark Theme (`.d1-dark`)
- Приоритет: P1
- Окружение: Chrome / Firefox / WebKit, `1440×900`, `.d1-dark` на `<html>`
- Шаги: Включить `.d1-dark`, дождаться применения стилей, проверить контрастность поверхностей, заголовков, `headline`, `description` и отсутствие визуальных артефактов.
- Ожидаемый результат: Все элементы `D1Page` читаемы и корректно адаптированы к тёмной теме.
- Доказательства: `screenshots/TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] RTL-направление (`dir="rtl"`)
- Приоритет: P1
- Окружение: Chrome / Firefox / WebKit, `1440×900`
- Шаги: Проверить `[data-testid="demo-page-rtl"]` (внутри `dir="rtl"`) и общий RTL-рендеринг страницы (`document.documentElement.dir = 'rtl'`).
- Ожидаемый результат: Иконка с `iconDir` зеркалируется в RTL, текст и слоты выровнены без наложений и переполнения.
- Доказательства: `screenshots/TC-VIS-003-chrome-rtl-1440x900.png`, `screenshots/TC-VIS-003-chrome-rtl-closeup.png`.

### [TC-VIS-004] Иконки, палитра, `captionDecorative`, `headerAttrs` и `icon=null`
- Приоритет: P1
- Окружение: Chrome, `1440×900`
- Шаги: Проверить `[data-testid="demo-page-icon-attrs"]` (внутри `.d1-palette--blue`), `[data-testid="demo-page-icon-selected"]`, `[data-testid="demo-page-null-icon"]`.
- Ожидаемый результат: `data-page-icon="settings"` и `.demo-page-header-extra` применены, `captionDecorative` помечает подпись `aria-hidden="true"`, `icon=null` не рендерит элемент иконки, палитра окрашивает `headline` и `iconPalette`.
- Доказательства: `screenshots/TC-VIS-004-chrome-icons-closeup.png`.

### [TC-VIS-005] Все слоты (`#headline`, `#label`, `#caption`, `#trailing`, `#description`, `#default`)
- Приоритет: P1
- Окружение: Chrome, `1440×900`
- Шаги: Проверить `[data-testid="demo-page-slots"]`.
- Ожидаемый результат: Отображаются все 6 слотов без перекрытий и смещений, кнопка `Refresh` в `#trailing` кликабельна и визуально выровнена по шапке.
- Доказательства: `screenshots/TC-VIS-005-chrome-slots-closeup.png`.

### [TC-VIS-006] Составные интеграции (`D1Badge`, `D1Bleed`, `D1Alert`)
- Приоритет: P2
- Окружение: Chrome, `1440×900`
- Шаги: Проверить `[data-testid="demo-page-compound"]`.
- Ожидаемый результат: `D1Badge` аккуратно размещён в `#trailing`, `D1Bleed` + `D1Alert` в `#default` не создают горизонтального переполнения страницы.
- Доказательства: `screenshots/TC-VIS-006-chrome-compound-closeup.png`.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Полиморфный корневой `tag` и уровень заголовка `tagHeader`
- Приоритет: P1
- Окружение: Chrome / Firefox / WebKit
- Шаги: Нажимать кнопки `main`, `section`, `article`, `div`, `aside` и `h1`..`h6` для `[data-testid="demo-page-reactive-tags"]`.
- Ожидаемый результат: Корневой `tagName` и тег заголовка переключаются реактивно, `aria-labelledby="demo-page-custom-label-id"` и `aria-describedby="demo-page-custom-desc-id"` указывают на существующие DOM-элементы, `DemoValue` синхронен.

### [TC-INT-002] Интерактивные переключения `iconTurn`, `iconHide` и `selected`
- Приоритет: P1
- Окружение: Chrome / Firefox / WebKit
- Шаги: Нажать `Toggle Icon Turn`, `Toggle Icon Hide`, `Toggle Selected`, затем повторно вернуть исходное состояние.
- Ожидаемый результат: Модификаторы иконки (`turn`, `hide`) и смена иконки `star` ↔ `favorite` отрабатывают мгновенно и обратимо, `DemoValue` отражает текущее состояние.

### [TC-INT-003] Интерактивная кнопка в слоте `#trailing`
- Приоритет: P1
- Окружение: Chrome / Firefox / WebKit
- Шаги: Кликнуть по `Refresh` внутри `[data-testid="demo-page-slots"]` дважды (мышь и `Enter`/`Space`).
- Ожидаемый результат: Счётчик `actionClicks` в `DemoValue` увеличивается с `0` до `2` (и далее после клавиатурной активации).

### [TC-INT-004] Каскадирование контекста `area` (`page` / `block` / `compact` vs `header`)
- Приоритет: P1
- Окружение: Chrome / Firefox / WebKit
- Шаги: Переключать `area = page`, `area = block`, `area = compact` для `[data-testid="demo-page-area"]`.
- Ожидаемый результат: `[data-testid="demo-page-trailing-area"]` остаётся `Trailing Area: #header`, а `[data-testid="demo-page-body-area"]` реактивно меняется на `#page` → `#block` → `#compact`.

---

## BND — Граничные значения и безопасность

### [TC-BND-001] Пустой компонент, пустые строки, пробелы и body-only
- Приоритет: P1
- Окружение: Chrome / Firefox / WebKit
- Шаги: Проверить `demo-page-empty`, `demo-page-empty-strings`, `demo-page-whitespace`, `demo-page-body-only`.
- Ожидаемый результат: Обёртка `.d1-page__body` не рендерится ни в одном из этих случаев, корневой класс `.demo-page-custom` сохранён.

### [TC-BND-002] Числовой `0`, отрицательные/десятичные числа, одиночный символ
- Приоритет: P1
- Окружение: Chrome / Firefox / WebKit
- Шаги: Проверить `demo-page-zero` и `demo-page-numeric`.
- Ожидаемый результат: В `demo-page-zero` отображаются `"0"` в `headline`, `label`, `caption`, `description` (не трактуются как пустые). В `demo-page-numeric` отображаются `-42`, `A`, `99.95`, `-12.5`.

### [TC-BND-003] Unicode/emoji, длинная неразрывная строка, XSS и узкий контейнер `280px`
- Приоритет: P1
- Окружение: Chrome / Firefox / WebKit
- Шаги: Проверить `demo-page-unicode-xss` и `demo-page-narrow`.
- Ожидаемый результат: Текст Unicode/emoji отображается без искажений; `<script>alert('xss')</script>` и `<img src=x onerror=alert(1)>` выведены буквально (`<img>` не создан, `alert` не вызван); длинное слово и узкий контейнер `280px` переносятся через `wrapAnywhere` без горизонтального переполнения.

### [TC-BND-004] Жизненный цикл `v-if` (unmount / remount)
- Приоритет: P1
- Окружение: Chrome / Firefox / WebKit
- Шаги: Нажать `Unmount Page`, проверить отсутствие `[data-testid="demo-page-lifecycle"]`, затем нажать `Mount Page` и проверить восстановление.
- Ожидаемый результат: `countUnmounted === 0`, `countRemounted === 1`, `0` ошибок в консоли.

---

## RSP — Адаптивность

### [TC-RSP-001] Матрица разрешений `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`
- Приоритет: P1
- Окружение: Chrome / Firefox / WebKit
- Шаги: Изменить viewport по каждому разрешению, проверить `scrollWidth <= clientWidth` для документа и ключевых `D1Page`.
- Ожидаемый результат: Горизонтального переполнения нет ни на одном разрешении во всех 3 движках.
- Доказательства: `screenshots/TC-RSP-001-chrome-375x812.png`, `screenshots/TC-RSP-001-firefox-375x812.png`, `screenshots/TC-RSP-001-webkit-375x812.png`.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- Приоритет: P1
- Окружение: Chrome, `320×568`
- Шаги: Проверить `document.documentElement.scrollWidth <= window.innerWidth` и отсутствие обрезки контента `D1Page`.
- Ожидаемый результат: Переполнение отсутствует (`overflow: false`), контент читаем и переносится.
- Доказательства: `screenshots/TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] `axe-core` в Light и Dark темах
- Приоритет: P0
- Окружение: Chrome, `1440×900`, Light и Dark
- Шаги: Запустить `axe.run()` по всему документу и отдельно по примерам `D1Page` (исключая внешнюю обёртку демо).
- Ожидаемый результат: **`0` нарушений внутри `D1Page`** в обеих темах. Нарушение `heading-order` оболочки демо фиксируется как `⚠️` примечание.

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light и Dark)
- Приоритет: P1
- Окружение: Chrome, `1440×900`, Light и Dark
- Шаги: Измерить фактический контраст текста `headline`, `label` (`h1`), `caption` и `description` относительно эффективного фона.
- Ожидаемый результат: Обычный текст (`caption`, `description`, `headline` если < 24px/18.67px bold) ≥ `4.5:1`, крупный текст (`h1` ≥ 24px) ≥ `3.0:1`.

### [TC-A11Y-003] ARIA-семантика, клавиатурная навигация, `:focus-visible` и размеры целей (WCAG 2.4.7 / 2.5.8)
- Приоритет: P1
- Окружение: Chrome, `1440×900`
- Шаги: Проверить `demo-page-a11y-default` (авто-ID `aria-labelledby`/`aria-describedby`), `demo-page-a11y` (`role="region"`, `headerAttrs.labelId` fallback, `descriptionId`), клавиатурный обход `Tab`/`Shift+Tab` и активацию `Enter`/`Space` на `Header Action` и `Body Action`, а также размеры интерактивных кнопок ≥ `24×24px`.
- Ожидаемый результат: Все ARIA-ссылки валидны и ведут на существующие элементы DOM, `:focus-visible` виден с достаточным контрастом, цели ≥ `24×24px`.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 text spacing
- Приоритет: P1
- Окружение: Chrome, `1440×900` (`forced-colors: active`, `reducedMotion: 'reduce'`) и `640×900` (WCAG 1.4.12)
- Шаги: Эмулировать `reducedMotion: 'reduce'`, `forcedColors: 'active'`, применить CSS overrides WCAG 1.4.12 (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`, `p { margin-bottom: 2em }`).
- Ожидаемый результат: В `forced-colors` все тексты и границы видимы, при `text-spacing` нет переполнения и обрезания, переходы иконок уважают `prefers-reduced-motion`.
- Доказательства: `screenshots/TC-A11Y-004-chrome-forced-colors.png`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сеть во всех 3 браузерах
- Приоритет: P0
- Окружение: Chrome / Firefox / WebKit
- Шаги: Записывать `console` (`error`, `warning`), `pageerror`, `requestfailed` и HTTP ≥ `400` на протяжении всей загрузки и всех интеракций.
- Ожидаемый результат: `0` ошибок консоли, `0` `pageerror`, `0` failed network requests во всех 3 браузерах (в Firefox допускается только предсуществующее уведомление Quirks Mode из `packages/demo/index.html`).
