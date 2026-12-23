# Код-ревью сущности: `ClockDial`

Директория: [ClockDial](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ClockDial)

## 1. Итог и оценка качества

**Оценка: C (70/100) — Frozen (3 открытых `P1` и 2 `P2`, требующие решения по контракту/стилям).**

> Вся TypeScript-логика и 129/129 unit/SSR-тестов чисты (`vitest`: 11/11 файлов PASS, `eslint`: 0 ошибок, `vue-tsc`: 0 ошибок). Снижение оценки и заморозка вызваны подтверждёнными в браузере дефектами CSS (RTL, контраст выбранного внутреннего кольца 24h, курсор `readonly`, точка `disabled`) и ARIA-диапазоном `defaultsClockDial`.

Пофайловые отчёты:
- [code_review_ClockDial.ts.md](./code_review_ClockDial.ts.md) — **C (79/100, Frozen)**
- [code_review_ClockDialArrows.md](./code_review_ClockDialArrows.md) — **A (100/100)**
- [code_review_ClockDialControl.md](./code_review_ClockDialControl.md) — **A (100/100)**
- [code_review_ClockDialDesign.md](./code_review_ClockDialDesign.md) — **A (98/100)**
- [code_review_ClockDialEmit.md](./code_review_ClockDialEmit.md) — **A (100/100)**
- [code_review_ClockDialEvent.md](./code_review_ClockDialEvent.md) — **A (100/100)**
- [code_review_ClockDialList.md](./code_review_ClockDialList.md) — **A (100/100)**
- [code_review_ClockDialSelect.md](./code_review_ClockDialSelect.md) — **A (100/100)**
- [code_review_ClockDialValue.md](./code_review_ClockDialValue.md) — **A (100/100)**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Отличное разделение на 9 классов с ленивой инициализацией и DI |
| Зависимости и использование | A | 0 зависимостей от других конструкторов |
| Современность (vs Legacy) | A | Строгий TS, rAF-коалесцирование, IME guard, `pointercancel`/`blur` |
| Дизайн сущности | B | Логика согласована, но в `style.scss` отсутствует `direction: ltr` для геометрии циферблата и обработка `--readonly` |
| Безопасность | A | Нет XSS-векторов; экранированный HTML в демо безопасен |
| Доступность и ARIA | C | **P1**: `aria-valuemin="0"` / `aria-valuemax="60"` для режимов `12h` и `24h` без явных `min`/`max` |
| SSR и изоморфизм | A | 3/3 SSR-теста PASS, ленивые помощники не создаются в SSR |
| Безопасность памяти | A | Все 7 слушателей `window` и rAF очищаются в `onPointerEnd`/`onUnmounted` |
| Баги и граничные случаи | C | **P1**: коллапс меток в RTL (`TC-RSP-002`); **P1**: падение контраста выбранного внутреннего кольца 24h (`TC-VIS-002`) |
| Unit-тесты | A | `vitest`: 11/11 файлов (129/129 PASS); `eslint`: 0; `vue-tsc`: 0 |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, без `any` (кроме возврата слотов в `types.ts` — правило 9), системные метки на месте |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

Автоматические правки не применялись: сущность заморожена до согласования исправлений `P1` (публичный контракт `defaultsClockDial`, CSS-стили `constructor/ClockDial/style.scss` и `d1/ClockDial/properties.json`). Регистрация в `packages/constructor/ai-review.md` также отложена до снятия заморозки.

## 3. Подробные находки (`P0`–`P3`)

### P1-1: Коллапс циферблата и смещение центральной точки в RTL (`TC-RSP-002`)
- **Файлы:** [style.scss:17-21, 84-91](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ClockDial/style.scss#L17-L91)
- **Трасса воспроизведения:** `<html dir="rtl">` + `<D1ClockDial type="12" />` (`x=1104, y=332, 256×256`) → в `direction: rtl` flex-дочерний элемент `.d1-clockDial__name` (40 px) прижимается к правой кромке `.d1-clockDial__value` (у центрального pivot `right: 50%`), а `.d1-clockDial__point` (`left` + `right` + фиксированный `width: 12px`) привязывается к `right: 0` → фактические координаты в браузере: `12: (1212, 420)`, `3: (1232, 440)`, `6: (1212, 460)`, `9: (1192, 440)` (весь циферблат сжался в круг ~40 px), `.d1-clockDial__point: (1348, 454)` (у правого края!).
- **Ожидание:** аналоговый циферблат сохраняет круговую геометрию (`direction: ltr`), числа расположены на внешнем радиусе `100 px`, точка — по центру.
- **Before / After:**
  ```scss
  // packages/constructor/src/constructors/ClockDial/style.scss
  // Before:
  @mixin mixinClockDial {
    @include ui.initByCustom('sys.valuePadding', calc(ui.v('??valueWidth') / 2));

    position: relative;
    @include ui.aspectRatio(#{1/1});
    @include ui.textSelectNone;

  // After:
  @mixin mixinClockDial {
    @include ui.initByCustom('sys.valuePadding', calc(ui.v('??valueWidth') / 2));

    position: relative;
    direction: ltr;
    @include ui.aspectRatio(#{1/1});
    @include ui.textSelectNone;
  ```
  (Дополнительно проверить, чтобы `&__dial` сохранял нужное направление текста, если внутри передаётся локализованный текст.)

### P1-2: Специфичность `d1` снижает контраст выбранного внутреннего кольца 24h (`TC-VIS-002`)
- **Файлы:** [properties.json:79-87](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/ClockDial/properties.json#L79-L87), [styleToken.scss:144-152](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/ClockDial/styleToken.scss#L144-L152)
- **Трасса воспроизведения:** `<D1ClockDial type="24" :model-value="0" />` → правило `.d1-clockDial--type--24 .d1-clockDial__value:nth-child(n+13)` (специфичность `0,3,0`, идёт ниже в файле) перебивает `.d1-clockDial__value--selected` (`0,1,0`) и сбрасывает `--sys-color-opacity` с `0.92` (`primary-high`) до `0.64` (`surface-medium`) → фактический цвет в браузере:
  - светлая тема: внешнее выбранное `06` = `rgba(248, 250, 252, 0.92)` vs внутреннее выбранное `00`/`18` = **`rgba(248, 250, 252, 0.64)`**;
  - тёмная тема: внешнее выбранное `06` = `rgba(2, 6, 23, 0.92)` vs внутреннее выбранное `00`/`18` = **`rgba(2, 6, 23, 0.64)`**.
- **Ожидание:** выбранное значение во внутреннем кольце (`13..23`, `00`) должно иметь ту же непрозрачность текста `primary-high` (`0.92`), что и во внешнем.
- **Before / After:**
  ```json
  // packages/d1/src/components/Ui/ClockDial/properties.json
  // Before:
  "~type": {
    "24": {
      "#value": {
        "&:nth-child(n+13)": {
          "color-opacity": "{sys.opacity.surface.medium}"
        }
      }
    }
  }

  // After (далее перегенерировать npm --workspace=@dxtmisha/d1 run ui -- --name ClockDial):
  "~type": {
    "24": {
      "#value": {
        "&:nth-child(n+13):not(.??__value--selected):not(.??__value--disabled)": {
          "color-opacity": "{sys.opacity.surface.medium}"
        }
      }
    }
  }
  ```

### P1-3: Несоответствие `aria-valuemin` / `aria-valuemax` для режимов `12h` и `24h` (`TC-A11Y-001`)
- **Файлы:** [props.ts:51-59](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ClockDial/props.ts#L51-L59), [ClockDial.ts:168-172](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ClockDial/ClockDial.ts#L168-L172)
- **Трасса воспроизведения:** `<D1ClockDial type="12" v-model="value12" />` без явных `min`/`max` → `defaultsClockDial` задаёт `min: 0, max: 60` → в DOM у `12-hour dial`, `24-hour dial`, `Minute dial` и `Second dial` выставлены `aria-valuemin="0"` и `aria-valuemax="60"` (подтверждено `TC-A11Y-001`).
- **Ожидание:** эффективный диапазон по умолчанию соответствует типу циферблата (`12`: `1..12`, `24`: `0..23`, `minute`/`second`: `0..59`).

### P2-1: Курсор `pointer` на `censor` в режиме `readonly` (`TC-VIS-003`)
- **Файл:** [style.scss:101-105](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ClockDial/style.scss#L101-L105)
- Подтверждено в браузере: на `Readonly dial` элемент `.d1-clockDial__censor` отображает `cursor: pointer`, т.к. правил для `&--readonly` нет.

### P2-2: Полная непрозрачность центральной точки в `disabled` (тёмная тема) (`TC-VIS-003`)
- **Файлы:** [properties.json:71-78](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/ClockDial/properties.json#L71-L78), [styleToken.scss:138-140](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/ClockDial/styleToken.scss#L138-L140)
- `.d1-clockDial--disabled .d1-clockDial__point` меняет цвет на `onSurface`, но оставляет `background-opacity: 1`, поэтому в тёмной теме центральная точка светится полностью белой при стрелке `0.36`.

### P3: Мелкие замечания
- `ClockDialDesign.tsx:338-346`: в режиме `clock: true` авто-метка `aria-label` (форматированное время) перезаписывает пользовательский `aria-label` из attrs.
- `DemoClockDialPage.vue`: в граничных примерах длинный экранированный текст центра (`<img src=x onerror=alert(1)>` и `UnbrokenLongCenterTextWithoutSpaces1234567890`) накладывается на метки внутреннего кольца (`17–19`, `04`/`08`).
