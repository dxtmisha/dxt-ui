# Test Specification: `D1CollageItem` (`CollageItem`)

- **Компонент:** `D1CollageItem` (`packages/d1/src/components/Ui/CollageItem`) → `@dxtmisha/constructor` (`packages/constructor/src/constructors/CollageItem`)
- **URL стендов:**
  - `http://127.0.0.1:5175/component-collage-item` (`packages/demo/src/pages/components/DemoCollageItemPage.vue`)
  - `http://127.0.0.1:5175/component-collage` (`packages/demo/src/pages/components/DemoCollagePage.vue`, интеграция с `D1Collage`)
- **Окружения:** Встроенный видимый браузер (Chromium) + Puppeteer `Chrome/160.0.8195.19` (Blink), macOS, `deviceScaleFactor: 1`, Light/Dark (`html.d1-dark`), LTR/RTL (`html[dir="rtl"]`), `1440×900`, `768×1024`, `375×812`, `320×568`.
- **Недоступно в среде:** `iOS Simulator` (`xcrun simctl` без устройств), `Firefox`, `WebKit`.

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Bento spans, bar positions, display modes, states & slots (Light / LTR)
- Priority: P1
- Steps: Открыть `/component-collage-item` (`1440×900`), проверить `standard`, `wide`, `tall`, `large`, `banner`, `huge`, позиции бара `static`/`bottom`/`top`, режимы `auto`/`contain`/`cover`/`image object`/`coordinator`/`x/y offset`, состояния `selected`/`focus`/`compact`/`iconCheck` (`star`, `{ icon: 'verified' }`, `null`), слоты `#barTrailing` и `#barBody`.
- Expected: Точные пропорции сетки, корректные CSS-переменные `--d1-collageItem-sys-width`/`height`, отсутствие наложений и обрезаний в десктопе.

### [TC-VIS-002] Dark mode (`html.d1-dark`, `1440×900`)
- Priority: P1
- Steps: Включить `html.d1-dark`, проверить читаемость баров и контраст иконки выбора на карточках `states` и `spans`.
- Expected: Текст и иконка выбора сохраняют достаточный контраст (`>= 3:1` для UI-иконок и `>= 4.5:1` для обычного текста).

### [TC-VIS-003] RTL (`html[dir="rtl"]`, `1440×900`)
- Priority: P1
- Steps: Установить `dir="rtl"` на `<html>`, проверить смещение `.d1-collageItem__icon` и выравнивание текста бара.
- Expected: Иконка зеркалируется через `inset-inline-end` в левый угол (`offsetFromLeft: 8px`), горизонтального переполнения нет.

### [TC-VIS-004] Интеграция в `D1Collage` (`woven`, `masonryHorizontal`, `masonryVertical`)
- Priority: P1
- Steps: Открыть `/component-collage`, проверить `data-width`/`data-height`, `--d1-collageItem-sys-*` и чередование `d1-collageItem--compact` (`80%`) в `woven`.
- Expected: Все варианты корректно считывают коэффициенты `CollageItemDimensions` и класс `compact`.

---

## INT — Функциональное поведение и переходы

### [TC-INT-001] Переключение `selected`, `focus`, `compact` и прямой клик по карточке
- Priority: P1
- Steps: Последовательно нажать `Toggle Selected` (дважды), `Toggle Focus`, `Toggle Compact` и кликнуть по `demo-collage-item-selected`.
- Expected: Классы, размеры (`176px` ↔ `220px`), `States`-индикатор и анимация иконки синхронно обновляются.

### [TC-INT-002] Frame-by-frame motion (`prefers-reduced-motion` + mid-transition reversal)
- Priority: P2
- Steps: Запустить `requestAnimationFrame`-семплирование `opacity` и `transform` `.d1-collageItem__icon` при снятии `selected` и прерывании/реверсе через `60ms`; отдельно проверить `transitionDuration` при `prefers-reduced-motion: reduce`.
- Expected: Плавный реверс без скачков и зависаний; при `prefers-reduced-motion: reduce` `transition-duration: 0s`.

### [TC-INT-003] Events (`click`, `clickLite`, `load`) и `Expose` API (`index` fallback)
- Priority: P1
- Steps: Нажать `Inspect Expose`, кликнуть `.d1-collageItem__body` на `demo-collage-item-event` и `demo-collage-item-index`, а также кликнуть напрямую по `.d1-collageBar`.
- Expected: `loads=1`, `value=collage-item-42`, `detail`, `w=15, h=6, tag=figure`; `index` fallback возвращает `item-index-7`; зафиксировать поведение клика по `.d1-collageBar`.

### [TC-INT-004] Lifecycle (Unmount / Mount)
- Priority: P1
- Steps: Нажать `Unmount CollageItem`, проверить отсутствие `demo-collage-item-lifecycle`, затем нажать `Mount CollageItem`.
- Expected: Элемент чисто удаляется и восстанавливается с загруженным изображением и `0` ошибок.

### [TC-INT-005] Клавиатурное управление в `D1Collage` (`control` mode)
- Priority: P1
- Steps: На `/component-collage` сфокусировать `demo-collage-control` через `Tab`, нажать `ArrowRight`, проверить `d1-collageItem--focus` и `aria-activedescendant`, затем нажать `Enter` и `Space`, и для позитивного контроля кликнуть `.d1-collageItem__body`.
- Expected: `ArrowRight` перемещает фокус и обновляет `aria-activedescendant`, `Enter`/`Space` переключает выбор элемента.

---

## BND — Граничные случаи и безопасность

### [TC-BND-001] Пустые, пробельные, нулевые, отрицательные, Unicode, XSS и длинные неразрывные строки
- Priority: P1
- Steps: Проверить все 6 карточек в `[data-testid="demo-collage-item-boundaries"]`.
- Expected: `empty`/`whitespace` без битого `<img>` и без `<figcaption>`; `0`, `-5`, `12.5` видны; `<img src=x onerror=alert(1)>` экранирован как текст; длинный токен переносится/обрезается без переполнения.

---

## RSP — Адаптивность

### [TC-RSP-001] Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`375×812`)
- Priority: P1
- Steps: Изменить viewport, проверить `scrollWidth <= innerWidth` и ширину `label` в `demo-collage-item-standard`.
- Expected: Нет горизонтального скролла документа и критического сжатия подписей.

### [TC-RSP-002] Narrow Mobile (`320×568`)
- Priority: P2
- Steps: Проверить `scrollWidth <= innerWidth` и читаемость `Standard`/`Tall`/`Large`/`Banner` на `320×568`.
- Expected: Reflow без горизонтального переполнения и обрезания подписей.

---

## A11Y — Доступность

### [TC-A11Y-001] Семантика, фокусировка, доступное имя, `:focus-visible`, `aria-hidden` и размеры тапов
- Priority: P1
- Steps: Проверить `demo-collage-item-a11y`, `demo-collage-item-event`, `demo-collage-item-compact`, `demo-collage-item-focus`; сфокусировать `focus` и `a11y` через `Tab` / `:focus-visible`; проверить `aria-hidden` на иконке и размеры кнопок.
- Expected: Интерактивный `body` фокусируем, имеет доступное имя и видимый индикатор `:focus-visible`; декоративные иконки скрыты `aria-hidden="true"`.

---

## LOG — Рантайм, консоль и сеть

### [TC-LOG-001] Ошибки консоли, предупреждения Vue, сбои сети и загрузка изображений
- Priority: P1
- Steps: Собрать события `console`, `pageerror`, `requestfailed`, HTTP `>= 400` и проверить `img.complete && img.naturalWidth > 0` для всех картинок.
- Expected: `0` ошибок/предупреждений/битых запросов и `100%` загруженных изображений.
