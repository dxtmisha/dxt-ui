# Test Cases: `D1Collage`

Спецификация визуального и функционального тестирования `D1Collage` (`@dxtmisha/d1/D1Collage` / `@dxtmisha/constructor/Collage`) на стенде `http://127.0.0.1:5175/component-collage`.

## VIS — Визуальный рендеринг

### [TC-VIS-001] Вариант `standard` (4 колонки, смешанные фото и SVG)
- Priority: P1
- Expected result: 4 равных квадратных карточки без overflow, читаемые оверлей-бары.

### [TC-VIS-002] Вариант `quilted` (все span: `huge`, `large`, `standard`, `tall`, `wide`, `banner`)
- Priority: P1
- Expected result: Корректные `grid-column`/`grid-row` span и dense-упаковка без overflow.

### [TC-VIS-003] Вариант `woven` (3 колонки, шахматный `compact`)
- Priority: P1
- Expected result: Чередование `[false, true, false, true, false, true]` (80% высота у compact).

### [TC-VIS-004] Вариант `masonryHorizontal` и Expose API
- Priority: P1
- Expected result: Карточки заполняют ширину контейнера по пропорциям без overflow; `update()` / `getValue()` / `getDetail()` работают.

### [TC-VIS-005] Вариант `masonryVertical` (пропорции и высота треков)
- Priority: P1
- Expected result: Карточки не схлопываются ниже высоты `CollageBar`, треки имеют положительную высоту.

### [TC-VIS-006] Позиции `CollageBar` (`top`, `bottom` + `selected`, `static`) в Light и Dark mode
- Priority: P1
- Expected result: Высокий контраст во всех трёх позициях и обеих темах.

### [TC-VIS-007] Динамические колонки (`1`, `2`, `4`, `12`)
- Priority: P2
- Expected result: `--d1-collage-columns` и размеры карточек обновляются без горизонтального overflow.

### [TC-VIS-008] Проекция слотов (`#default`, `#barBody`, `#barTrailing`)
- Priority: P2
- Expected result: Слоты рендерятся в корректных областях карточек.

### [TC-VIS-009] RTL (`dir="rtl"`) на `woven`
- Priority: P2
- Expected result: Порядок колонок зеркалируется справа налево, `CollageWoven` верно вычисляет 3 колонки.

## INT — Функциональное поведение

### [TC-INT-001] Control mode: `ArrowRight`, `Space`, `Enter`, `aria-activedescendant`, `control=false`
- Priority: P1
- Expected result: Фокус переносится стрелкой, `Space`/`Enter` переключают выбор, при `control=false` клик не меняет `selected`.

### [TC-INT-002] Lifecycle mount / unmount (`v-if`)
- Priority: P2
- Expected result: `Collage` полностью размонтируется и чисто монтируется повторно.

## BND — Границы и безопасность

### [TC-BND-001] `keyValue`/`keyLabel` (`0`, `''`, `'   '`, `-12.5`, Unicode, XSS), `empty`, `narrow`
- Priority: P1
- Expected result: `0` и `-12.5` отображаются, пустые/пробельные заголовки скрывают бар, XSS отображается текстом, узкий контейнер не переполняется.

## RSP — Адаптивность

### [TC-RSP-001] Viewports `768×1024`, `375×812`, `320×568` для всех 5 вариантов
- Priority: P1
- Expected result: Отсутствует горизонтальный overflow документа и каждого варианта.

## A11Y — Доступность

### [TC-A11Y-001] Структура `role="listbox"` / `role="option"` / `aria-selected` / отсутствие вложенных `role="button"`
- Priority: P1
- Expected result: Корректная ARIA-семантика, нет дублирующих `tabindex="0"`/`role="button"` внутри `role="option"`.

## LOG — Консоль и сеть

### [TC-LOG-001] Отсутствие ошибок консоли, `pageerror` и failed network requests
- Priority: P1
- Expected result: `0` ошибок, `0` предупреждений, `0` упавших запросов.
