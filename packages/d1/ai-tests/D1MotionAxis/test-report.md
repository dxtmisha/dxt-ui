# Отчёт о визуальном и функциональном тестировании: D1MotionAxis

## 1. Краткое резюме

- **Компонент:** `D1MotionAxis` (`@dxtmisha/d1`)
- **Исходный код:** [`MotionAxis`](../../src/components/Ui/MotionAxis/D1MotionAxis.vue)
- **URL демо-стенда:** `http://localhost:3000/component-motion-axis`
- **Материалы:** `Нет`
- **Дата тестирования (UTC):** `2026-12-08T17:31:12Z`
- **Окружение:** `Headless Chrome 158 (CDP, Desktop 1440×900, Tablet 768×1024, Mobile 375×812 / 320×568)`
- **Покрытие тест-кейсами:** 9 / 9 (`100%`)
- **Итог:** **9 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` провал) — переходы по осям `x`/`y`/`z`, ленивая инициализация, `v-model:selected` и `v-model:model-selected`, RTL (`dir="rtl"`), изоляция вложенного `MotionAxis`, 45 быстрых рандомных прерываний анимаций, стресс-тест на 100 слайдов с 74 быстрыми переключениями туда-сюда, адаптивность и перенос неразрывного текста подтверждены без ошибок.

---

## 2. Базовая матрица

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Первичный рендеринг осей X/Y/Z, `direction`, `animationHeight`, `inDom`, `modelSelected`, RTL, вложенного `MotionAxis` и 100-слайдового стенда | ✅ | Отрендерено 16 групп (`totalElements=24`, `visibleCount=21`, 3 граничных пустых экземпляра), `scrollWidth=1440 === innerWidth=1440`, `overflowX=false`. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Программные переходы `next()`/`back()`/`top()`/`bottom()`/`up()`/`left()`, добавление слайда и жизненный цикл `v-if` | ✅ | `next()->slide2`, `back()->slide1`, `bottom('slide3')->slide3` (`hasAxisY=true`), `left('slide1')->slide1`, `Add Slide->step-3`, размонтирование в процессе перехода (`axesWhileUnmounted=0`) и повторное монтирование (`axesAfterRemount=1`) без ошибок. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Синхронизация `v-model:model-selected`, переходы в `dir="rtl"` и изоляция вложенного `MotionAxis` | ✅ | Приоритет `modelSelected` над `selected="slide3"` подтверждён (`initialModelKey="slide1"`, переключение на `"slide2"`); RTL-переход на `"slide2"` прошёл без переполнения (`rtlOverflow=false`); переключение `Inner 2` оставило внешний контейнер на `"outer1"` (`innerActiveAfterInner="inner2"`), после чего `Outer 2` переключил внешний на `"outer2"`. | ![TC-INT-002](./screenshots/TC-INT-002.png) |
| `TC-INT-003` | Многократные хаотичные рандомные переключения (45 кликов с интервалами `15–90ms`) с прерыванием анимаций | ✅ | Выполнено 45 быстрых случайных переключений по группам `Direction Modes`, `Animation Height` и `Programmatic Expose`: все 3 контейнера стабилизировались с `slideCount=1`, `activeCount=1`, `stuckPrevious=0`, `stuckPreparation=0`, `stuckStart=false`, `stuckMove=false`, `inlineHeight=""`, `stuckScrollHidden=0`, `overflowX=false`. | ![TC-INT-003](./screenshots/TC-INT-003.png) |

### 2.3 Граничные случаи (`BND`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Пустые слайды, числовые ключи, Unicode/экранированный XSS-текст и неразрывная строка в узком боксе | ✅ | В узком контейнере (`narrowBoxWidth=280px`) активный слайд занимает `246px` (`slideFitsBox=true`, `overflow-wrap: anywhere`), `<script>alert('xss')</script>` отображается как безопасный экранированный текст (`unicodeEscapedRendered=true`), `scrollWidth=1440 === innerWidth=1440`. | ![TC-BND-001](./screenshots/TC-BND-001.png) |
| `TC-BND-002` | Стресс-тест на 100 слайдов (`slide-1`..`slide-100`) и 74 быстрых переключения туда-сюда и рандомных прыжков | ✅ | При старте в DOM `1` слайд из 100 (`slide-1`). За `2973ms` выполнено `74` переключения (20 пинг-понг `next`/`back`, 50 рандомных прыжков/смещений `±15`/смен осей `x`/`y`/`z` с `animationHeight`, 4 финальных перехода): компонент точно остановился на `slide-16`, `finalDomSlideCount=1` (99 неактивных выгружены), `stuckPrevious=0`, `stuckPreparation=0`, `stuckStart=false`, `stuckMove=false`, `demoValueSynced=true`, `overflowX=false`. | ![TC-BND-002](./screenshots/TC-BND-002.png) |

### 2.4 Адаптивность (`RSP`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Проверка вьюпортов `1440×900`, `768×1024`, `375×812`, `320×568` | ✅ | `1440px`: `1440===1440`; `768px`: `768===768`; `375px`: `375===375`; `320px`: `320===320`; `overflowingSelf=0` на всех разрешениях. | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | WAI-ARIA `role="region"`, `aria-live="polite"` и `aria-label` | ✅ | Подтверждены `roles=["region"]`, `ariaLive=["polite"]` и `ariaLabels=["Accessible step content"]` на корневом элементе доступного региона слайдов. | — |

### 2.6 Логи и консоль (`LOG`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | События (`update:selected`, `update:modelSelected`, `motionAxis`), ошибки консоли, предупреждения Vue и HTTP-ответы | ✅ | Секция `Events` фиксирует `update:selected`, `update:modelSelected` и `motionAxis`; после всех 119+ быстрых переключений `consoleErrors=[]`, `vueWarnings=[]`, `pageErrors=[]`, `failedRequests=[]`. | — |

---

## 3. AI-аудит и рекомендации

1. **Устойчивость к массовым прерываниям и 100 слайдам:** При `45` хаотичных рандомных переключениях (`TC-INT-003`) и `74` быстрых переключениях туда-сюда по `100` слайдам с активным `animationHeight` (`TC-BND-002`) компонент не оставляет «призрачных» слайдов, не теряет синхронизацию с `v-model:selected` и удерживает в DOM ровно `1` элемент после стабилизации.
2. **Ленивая инициализация и производительность переходов:** `MotionAxis` не создаёт ни одного из 8 подчинённых helper-классов при статическом рендеринге/монтировании/SSR, активируя их только при реальной смене слайда или вызове `expose`.
3. **RTL-позиционирование, изоляция вложенных осей и чистота рантайма:** `isRtl(element)` и фильтрация прямых дочерних слайдов (`:scope >`, `element.children`, `target?.parentElement === this.element.value`) полностью изолируют вложенные `MotionAxis` и корректно отрабатывают в `dir="rtl"`; все 9 кейсов пройдены с `0` ошибками консоли, `0` `[Vue warn]` и `0` сетевыми сбоями.
