# Спецификация визуального и функционального тестирования: `D1Video` (`Video`)

- **Компонент**: `D1Video` (`packages/d1/src/components/Ui/Video/D1Video.vue`) / конструктор `Video` (`packages/constructor/src/constructors/Video/`)
- **Демонстрация**: `http://localhost:3000/component-video` (`packages/demo/src/pages/DemoVideoPage.vue`)
- **Язык отчёта**: Русский

---

## VIS — Визуальный рендеринг и соответствие дизайн-системе

### [TC-VIS-001] Единый стиль пилюль и размещение контролов Direct HTML5 видео
- Priority: P1
- Requirement: Унифицированные 32px полупрозрачные пилюли (`#badge`, `#time`, `#volume`, `#controlButton`), верхняя правая группа утилит (`controlsEnd`), отсутствие внешней рамки по умолчанию.
- Environment: Chromium, 1440×900, Light/Dark, LTR.
- Preconditions: Открыта страница `http://localhost:3000/component-video`, секция 1.
- Steps:
  1. Проверить визуальное выравнивание и высоту `#badge`, `#controlButton`, `#volume`, `#time`.
  2. Проверить расположение `1x`, `Loop`, `PiP`, `Fullscreen` в правом верхнем углу.
- Expected result: Все элементы имеют одинаковую высоту `32px`, единую полупрозрачную подложку с `backdrop-filter`, без двойного шва внутри `#volume` и без жёсткой внешней рамки по умолчанию.
- Evidence: Скриншот и замеры геометрии.

### [TC-VIS-002] Компактная полоса перемотки у нижнего края (`4px → 8px`) и зона нажатия под кнопками
- Priority: P1
- Requirement: Полоса перемотки прижата к нижнему краю (`0px`), зона нажатия `12px` начинается сразу под кнопками, при наведении полоса увеличивается до `8px` без сдвига панели.
- Environment: Chromium, 1440×900.
- Preconditions: Секция 1, мышь вне таймлайна.
- Steps:
  1. Измерить `controlsBar.bottom`, `timeline.top`, `timeline.height`, `timelineTrack.height`.
  2. Навести курсор в верхнюю часть `timeline` сразу под кнопками.
  3. Измерить `timelineTrack.height` и `controlsBar.top`.
- Expected result: `controlsBar.bottom === timeline.top` (`0px`), `timeline.height === 12px`, `timelineTrack` растёт `4px → 8px`, сдвиг `controlsBar` равен `0px`, кнопки остаются чёткими.
- Evidence: Геометрия и скриншот наведения.

### [TC-VIS-003] Варианты `controlsMode`, `aspectRatio`, `fit`, `rounded`, `bordered`, `elevated`, Dark Mode и RTL
- Priority: P1
- Requirement: Корректный рендер всех модификаторов дизайн-системы, тёмной темы и зеркального направления `RTL`.
- Environment: Chromium, 1440×900, Light + Dark, LTR + RTL.
- Preconditions: Секции 2, 5, 6, 7.
- Steps:
  1. Проверить рендер карточек `controlsMode` (`custom`, `native`, `none`, минимальные флаги).
  2. Проверить `aspectRatio` (`wide`, `standard`, `square`, `vertical`, `cinema`, `auto`), `fit`, `rounded`, `bordered`, `elevated`.
  3. Переключить тему на `Dark` и направление на `RTL`.
- Expected result: Все модификаторы применяются без обрезания и наложений; в `RTL` бейдж переходит вправо-верх, утилиты `controlsEnd` — влево-верх, панель воспроизведения зеркалится.
- Evidence: Скриншоты Light/Dark и LTR/RTL.

---

## INT — Функциональное поведение и состояния взаимодействия

### [TC-INT-001] Воспроизведение, пауза, стоп, перемотка, громкость, скорость, повтор и `v-model`
- Priority: P0
- Requirement: Синхронизация пользовательских действий, `v-model` и программного `expose` API.
- Environment: Chromium, 1440×900.
- Preconditions: Секция 1 (Direct HTML5 видео).
- Steps:
  1. Нажать `Play`, затем `Pause`, затем кликнуть по таймлайну (на ~40%).
  2. Переключить `Mute` и изменить громкость через `D1Slider`.
  3. Нажать `1x` (переключение скорости) и `Loop`, а также программные кнопки `Seek 2s`, `Speed 1.5x`, `Mute toggle`, `Stop`.
- Expected result: Индикаторы времени, скорости, звука и live-вывод состояния синхронно обновляются; в логе событий фиксируются соответствующие события.
- Evidence: Наблюдаемое состояние DOM, вывод модели и события.

### [TC-INT-002] Автоскрытие панели при бездействии курсора и удержание при наведении/фокусе
- Priority: P1
- Requirement: Панель скрывается при неподвижном курсоре во время воспроизведения и возвращается при движении мыши.
- Environment: Chromium, 1440×900.
- Preconditions: Секция 1, запущено воспроизведение.
- Steps:
  1. Увести курсор в центр видео и подождать `> controlsHideDelay` (2.5 с).
  2. Пошевелить курсором над видео.
- Expected result: Появляется модификатор `d1-video--controlsHidden` (контролы уходят с анимацией), при движении курсора восстанавливается `d1-video--controlsVisible`.
- Evidence: Наблюдаемые классы и скриншот.

### [TC-INT-003] Нативные контролы для всех сторонних хостингов (без двойных панелей)
- Priority: P0
- Requirement: Сторонние видеохостинги (`YouTube`, `Vimeo`, `Wistia`, `Cloudflare Stream`, `Kinescope`, `VK Video`, `Rutube`, `Bunny Stream`, `Dailymotion`) рендерят стандартные нативные контролы без дублирующей панели `D1Video`, а `Direct` сохраняет кастомную панель.
- Environment: Chromium, 1440×900.
- Preconditions: Секция 3.
- Steps:
  1. Запустить превью для `Direct MP4`, `YouTube`, `Vimeo`, `Wistia`, `Cloudflare Stream`, `Kinescope`, `VK Video`, `Rutube`, `Bunny Stream`, `Dailymotion`.
  2. Проверить наличие `.d1-video__controls` в DOM и визуальное отсутствие двойных панелей.
- Expected result: `Direct MP4` имеет `.d1-video__controls` (`1`), все сторонние хостинги имеют `0` `.d1-video__controls` и отображают единственную нативную панель хостинга.
- Evidence: Подсчёт DOM-элементов и скриншот.

### [TC-INT-004] Группировка кнопок в меню переполнения (`D1Menu`) при узком контейнере
- Priority: P1
- Requirement: При нехватке ширины кнопки переносятся в меню `⋮` (`D1Menu`), действия из меню выполняются и подсвечиваются.
- Environment: Chromium, узкий контейнер / 375×812.
- Preconditions: Карточка Direct видео со всеми кнопками в узкой ширине.
- Steps:
  1. Уменьшить вьюпорт до `375×812`.
  2. Проверить появление кнопки `⋮` и отсутствие горизонтального переполнения.
  3. Открыть меню `⋮` и кликнуть пункт (`Loop` или `Playback speed`).
- Expected result: Кнопки не вылезают за пределы плеера, меню открывается поверх плеера, выбранное действие выполняется, при открытом меню панель не скрывается.
- Evidence: Скриншот открытого меню в узком вьюпорте.

---

## BND — Граничные случаи, устойчивость и слоты

### [TC-BND-001] Состояния `empty`, `error` (+ `Retry`), `loading`, `skeleton`, `disabled`, `readonly` и слоты
- Priority: P1
- Requirement: Корректный рендер всех граничных состояний и пользовательских слотов (`poster`, `controls`, `overlay`, `loading`, `error`, `empty`).
- Environment: Chromium, 1440×900.
- Preconditions: Секции 4, 6, 7.
- Steps:
  1. Проверить наличие и видимость карточек `empty`, `error` (с `role="alert"` и кнопкой `Retry`), `loading`, `skeleton`, `disabled`, `readonly`.
  2. Проверить рендер пользовательских слотов.
- Expected result: Все состояния отображаются корректно без наложений и исключений; `disabled` блокирует взаимодействие; `error` содержит `role="alert"`.
- Evidence: Проверки DOM и скриншот.

---

## RSP — Адаптивность

### [TC-RSP-001] Адаптивная вёрстка на 1440×900, 768×1024 и 375×812 / 320×568
- Priority: P1
- Requirement: Отсутствие горизонтального скролла страницы и выхода контролов за пределы плеера на десктопе, планшете и мобильном экране.
- Environment: Chromium, 1440×900, 768×1024, 375×812, 320×568.
- Preconditions: Страница `http://localhost:3000/component-video`.
- Steps:
  1. Проверить `document.documentElement.scrollWidth <= window.innerWidth` на всех брейкпоинтах.
  2. Проверить, что кнопки и пилюли не выходят за границы `.d1-video__stage`.
- Expected result: Горизонтального переполнения нет, кнопки на узких ширинах аккуратно сворачиваются в меню переполнения.
- Evidence: Замеры ширин и мобильный скриншот.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Клавиатурная навигация, горячие клавиши, защита `D1Slider` и ARIA-атрибуты
- Priority: P1
- Requirement: `role="region"`, `aria-label`, `aria-pressed`, `aria-valuenow/min/max/valuetext`, `role="alert"` на ошибке, `title` на `<iframe>`, отсутствие конфликта стрелок на ползунке громкости `D1Slider`.
- Environment: Chromium, клавиатурный ввод.
- Preconditions: Секция 1 (Direct HTML5 видео).
- Steps:
  1. Сфокусировать корневой контейнер видео (`Tab`) и нажать `Space`, `ArrowRight`, `KeyM`.
  2. Перейти клавишей `Tab` на кнопки панели и на ползунок громкости (`[role="slider"]`).
  3. Нажать `ArrowRight` / `ArrowLeft` на ползунке громкости и убедиться, что видео не перематывается.
  4. Проверить размеры целей нажатия (`>= 24×24px`, фактически `32×32px`).
- Expected result: Горячие клавиши работают на корневом контейнере, но не перехватывают стрелки на ползунке громкости; все интерактивные элементы имеют корректные ARIA-атрибуты и видимый фокус.
- Evidence: Замеры ARIA/фокуса и результаты клавиатурных действий.

---

## LOG — Среда выполнения, сеть и консоль

### [TC-LOG-001] Отсутствие JS/Vue-ошибок и предупреждений гидратации SSR
- Priority: P0
- Requirement: 0 необработанных исключений, 0 предупреждений Vue/SSR при загрузке, переключениях и воспроизведении.
- Environment: Chromium, `http://localhost:3000/component-video`.
- Preconditions: Свежая загрузка страницы.
- Steps:
  1. Открыть страницу, пролистать все секции, выполнить взаимодействия из `TC-INT-001`–`TC-INT-004`.
  2. Собрать все сообщения консоли и ошибки страницы.
- Expected result: 0 JS-ошибок и 0 Vue-предупреждений со стороны приложения `localhost:3000`.
- Evidence: Сводка консольных логов.
