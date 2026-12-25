# Код-ревью: `Slider` (конструктор целиком)

## Итог и оценка качества

**Оценка: A — 96/100** (начальная 56 → после исправлений 96).

| Категория | Оценка |
| --- | :---: |
| Архитектура и модульность | A |
| Зависимости и использование | A |
| Современность (vs Legacy) | A |
| Дизайн сущности | A |
| Безопасность | A |
| Доступность и ARIA | B |
| SSR и изоморфизм | A |
| Безопасность памяти | A |
| Баги и граничные случаи | B |
| Unit-тесты | A |
| Правила проекта | A |

## Применённые автоматические исправления (`P2` и не поведенческие `P1`)

| Уровень | Что было | Где | Что сделано |
| --- | --- | --- | --- |
| `P1` | доступность: у ползунков не было имени | `SliderThumb*.ts`, `Slider.ts`, `props.ts` | проп `ariaLabel`, тексты `textMin`/`textMax` |
| `P1` | forced colors: слайдер был полностью невидим | `style.scss` | рамка рельса и подписи, заливка дорожки, ползунка и меток, пунктирный фокус, `GrayText` для отключённого |
| `P2` | вертикальные метки все стояли на высоте 50% | `style.scss` | правила `marks`/`mark` внутри `--vertical` |
| `P2` | отключённый слайдер отправлялся с формой | `SliderDesign.tsx` | `disabled` на скрытом поле |
| `P2` | `magnet` без `marks` отключал клавиатуру | `SliderMarks.ts` | магнит действует только при метках |
| `P2` | `Alt`/`Ctrl`/`Meta` + стрелки перехватывались | `SliderEvent.ts` | сочетания пропускаются браузеру |
| `P2` | перетаскивание не заканчивалось при потерянном `mouseup` | `SliderDragEvent.ts` | проверка `buttons === 0` |
| `P2` | фокус с клавиатуры показывался только лёгкой заливкой | `d1/.../Slider/properties.json` и `styleToken.scss` (генератор `npm run ui -- --name Slider`), `SliderEvent.ts`, `SliderThumb.ts` | обводка `{outline.md}` с зазором 2px вокруг кружка; после мыши и тапа её нет |
| `P2` | вертикальный свайп менял значение и не прокручивал страницу | новый `SliderTouch.ts`, `SliderEvent.ts`, `SliderDragEvent.ts`, `style.scss` | касание ждёт направления; `touch-action`; подпись по наведению только там, где есть наведение |
| `P2` | события без изменения значения | `SliderGo`, `SliderEvent`, `SliderDragEvent`, `SliderValue` | `input`/`change` только при новом значении |
| `P2` | значения извне вне границ или задом наперёд | `SliderValue.ts`, `SliderDesign.tsx` | показываются в границах и по порядку, модель не меняется |
| `P2` | `PageUp`/`PageDown` при метках без `magnet` равнялись стрелке | `SliderEvent.ts` | крупный шаг |
| `P2` | `readonly` был недоступен с клавиатуры и объявлялся отключённым | `Slider.ts`, `SliderDesign.tsx` | `tabindex="0"`, только `aria-readonly` |
| `P2` | значения вне сетки `step`, `max` достижим не везде | `SliderMarksData`, `SliderMarks`, `SliderValue` | как у нативного ползунка |
| `P2` | равный диапазон слал `update:modelValue` | `SliderValue.ts` | модель не переписывается |
| `P2` | точки меток на краях выступали за рельс | `SliderDesign.tsx`, `SliderMarksData.ts`, `style.scss` | точки на `min` и `max` не рисуются |
| `P2` | `magnet` в диапазоне: прижатый ползунок вставал на `99` | `SliderMarks.ts` | ближайшая метка с учётом `minimumDistance` |
| `P2` | `magnet`: клик и `End` расходились, когда метки не до границ | `SliderMarks.ts` | `min` и `max` тоже точки притяжения |
| `P2` | регресс: порядок членов и двойная проверка `magnet` | `Slider`, `SliderValue`, `SliderMarksData`, `SliderMarks`, `SliderFocus`, `SliderTouch` | перестановка без изменения поведения |
| `P2` | порядок членов классов | `SliderDesign`, `SliderDragEvent`, `SliderGo`, `SliderThumb`, `SliderValue` | перестановка без изменения кода |
| `P2` | `magnet`: метки между линиями сетки `step` были недостижимы указателем | `SliderMarksData.ts` | при `magnet` позиция указателя не округляется к шагу |
| `P2` | `magnet` в диапазоне на дробных метках пропускал метку на `minimumDistance` | `SliderMarks.ts` | допуск `1e-9` при сравнении с границей |
| `P2` | регресс: порядок пар min/max и геттеров | `SliderEvent`, `SliderThumb` | перестановка без изменения поведения |
| `P3` | у `readonly` курсор обещал действие (по решению разработчика) | `Slider.ts`, `style.scss` | класс `--readonly`, на ползунке и дорожке `cursor: default` |

Стили (в отчётах по файлам их нет):

```diff
+    @include ui.forcedColorsSurface;          // rail, label
+    @include ui.forcedColorsFill(Highlight);  // track
+      @include ui.forcedColorsFill;            // thumb::after, mark
+    &:focus-visible { @include ui.forcedColorsFocus; }
+    @include ui.subclass('marks') { margin: 0 auto; width: ui.v('??railHeight'); height: auto; }   // --vertical
+    @include ui.subclass('mark') { top: calc(100% - mark - markSize / 2); ... }                     // --vertical
```

Проверка: 180 тестов, `eslint`, `vue-tsc`, сборка `constructor` и `d1`, браузеры — см. [test-report.md](./test-report.md).

## Подробные находки (`P0`–`P3`)

### `P3` — сближенные ползунки у края не разводятся перетаскиванием верхнего

- **Где:** `SliderElement.ts / SliderDesign.tsx`.
- Подробно в [code_review_SliderElement.md](./code_review_SliderElement.md). Обход: клик по дорожке или клавиатура.

### Вне конструктора `Slider`

- `SliderField` не передаёт свою метку в слайдер: в демо `component-slider-field` без имени 19 из 25 ползунков (остальные получили `Minimum`/`Maximum`). Это строка 78 таблицы.
- `wikiData.ts` пакета `d1` перегенерирован (с вашего разрешения) и содержит новые пропы `ariaLabel`, `textMin`, `textMax`.


### Что проверено

- Выступ области касания и подписи за край слайдера не дефект (решение разработчика): на странице всегда есть боковой отступ; при отступе 24px горизонтальной прокрутки нет.
- Зависимости `Ripple`, `Skeleton`, `ModelValueInclude`, `EnabledInclude`, `AriaStaticInclude` уже были в `ai-review.md`; `TextInclude` используется по образцу других конструкторов.
- Экспорт `index.ts`, типы, `props.ts`, `properties.json` и `style.scss` согласованы с логикой; циклов в зависимостях нет.
- Потребители: `D1Slider`, `SliderField` (тесты проходят, демо работает без ошибок).
- Документация `wiki` (`slider.en.mdx`, `slider.ru.mdx`) дополнена разделом о доступном имени; демо дополнено случаями `magnet` без меток, вертикальные метки, отключённый диапазон и отключённый слайдер в форме.
- Проверено вместе со всей сущностью: 24 файла тестов, 180 тестов пройдено (`Slider` и `SliderField`), `eslint` без замечаний, `vue-tsc -p tsconfig.app.json` без ошибок.
