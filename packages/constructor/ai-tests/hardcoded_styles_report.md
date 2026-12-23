# Жёстко заданные значения в стилях конструкторов

Проверены `style.scss` и `properties.json` всех 127 конструкторов. Код не менялся. Инлайновые стили в TS/TSX не проверялись.

## 1. Значения дизайна (стоит перенести в D1)

| Что | Где |
| :--- | :--- |
| Рамки | `Cell`, `CollageItem`, `Window` исправлены; номера строк в разделе 4 старые |
| Размеры и отступы | `Bars:24` (64px, перенесено в D1), `ScrollSticky:36` (16px), `Field:539` (0.9em), `Skeleton:17` (.64em) |
| Значения по умолчанию через `initByCustom` | `Arrow:4-5` (8px), `Collage:5-6` (8px, 160px), `CropArea:4` (16px), `Window:8` (scale .8), `Progress:6` (20s). `Arrow` и `CropArea` D1 переопределяет |
| Длительности и кривые анимаций | `Progress`, `MotionTransform` (60-90ms), `MotionAxis` (90ms, 210ms), `Skeleton:84` (2.4s) |
| Масштабы | `CarouselPaginationItem:17,25`, `ClockDial:147`, `CollageItem:49`, `Icon:39,113,116`, `Image:132`, `Tooltip:35` |
| Смещение при открытии (64px) | `Snackbar/properties.json`, `Window/properties.json` |
| Маска с цветом `white` | `Badge:34` (цвет здесь задаёт только прозрачность маски) |

## 2. Спорное: системные цвета в forced colors

`CarouselPagination`, `CarouselPaginationItem`, `Cell`, `Window`.

## 3. Техническое, менять не нужно

- `z-index` (62 строки, 34 компонента): разрешено правилами 27 и 28 из `ai-memory.md`.
- `1px` для скрытых элементов и `flex-basis`: `FieldCounter`, `InputCodeItem`, `TableFlexItem`.
- `0.001s` (`Mask`, ловит автозаполнение), `0.1ms` (reduced motion в `Window`, `MotionTransform`).
- `Field:173` (16px, чтобы iOS не увеличивала страницу), `Window:98` (120vh).
- `linear` в переходах.
- Запасные значения в `ui.v(..., 40px)`: срабатывают, только если библиотека не задала переменную.

## 4. Полный вывод поиска

```text
===== easing 27 строк, 15 компонентов
Alert:7  transition: opacity #{ui.v('d.sys.transitionDuration.fade.exit')} linear;
Bars:8  transition: background-color ui.v('d.sys.transitionDuration.sm') linear;
Button:47  transition: opacity #{ui.v('d.sys.transitionDuration.standard')} linear;
Checkbox:23  transition-timing-function: linear;
Field:410  transition-timing-function: linear;
Icon:91  transition-timing-function: linear;
InputCodeItem:16  transition-timing-function: linear;
MotionTransform:78  transition: opacity 67ms linear 50ms;
MotionTransform:143  transition: opacity 67ms linear 50ms, visibility 67ms linear 50ms;
MotionTransform:167  transition: opacity 60ms linear 60ms;
MotionTransform:172  transition: opacity 60ms linear 60ms, visibility 60ms linear 60ms;
Progress:99  animation-name: ui.n('??linear-visible');
Progress:103  animation-name: ui.n('??linear-hidden');
Progress:138  animation-name: #{ui.n('??linear-type1')}
Progress:146  animation-name: #{ui.n('??linear-type1')}
Progress:158  animation: #{ui.n('??linear-type3')} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) infinite;
Progress:168  animation: #{ui.n('??linear-type2')} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
Progress:181  animation: #{ui.n('??linear-type4')} 1.2s linear infinite;
Progress:233  animation: #{ui.n('??circle-type2')} 2s linear infinite, #{ui.n('??circle-type3')} 1.5s ease-in-out infinite;
Progress:246  animation: #{ui.n('??circle-type2')} 1.2s linear infinite;
ProgressBar:27  transition-timing-function: linear;
Ripple:34  animation-timing-function: linear;
Scrollbar:54  transition-timing-function: linear;
Snackbar:23  transition: opacity #{ui.v('d.sys.transitionDuration.fade.exit')} linear;
Table:24  transition-timing-function: linear;
Tooltip:19  transition: opacity ui.v('d.sys.transitionDuration.xs') linear;
Tooltip:42  transition: opacity ui.v('d.sys.transitionDuration.xs') linear,
===== length 27 строк, 16 компонентов
Arrow:4  @include ui.initByCustom('arrowWidth', 8px);
Arrow:5  @include ui.initByCustom('arrowHeight', 8px);
Bars:24  width: calc(100% - 64px);
Cell:96  outline-width: 2px;
Cell:97  outline-offset: -2px;
Collage:5  @include ui.initByCustom('gap', 8px);
Collage:6  @include ui.initByCustom('cell-size', 160px);
Collage:60  grid-template-columns: repeat(auto-fit, minmax(max(1px, min(calc((ui.v('??cell-size') - (ui.v('??gap') * 9)) / 10), calc((100cqw - (ui.v('??gap') * 19)) / 20))), 1fr));
Collage:72  grid-template-rows: max(1px, calc((ui.v('??cell-size') - (ui.v('??gap') * 9)) / 10));
Collage:73  grid-auto-rows: max(1px, calc((ui.v('??cell-size') - (ui.v('??gap') * 9)) / 10));
Collage:79  min-height: calc((#{ui.v('?collageItem-sys-height', 1)} * max(1px, calc((ui.v('??cell-size') - (ui.v('??gap') * 9)) / 10))) + (ui.v('??gap') * (#{ui.v('?collageItem-sys-height', 1)} - 1)));
CollageItem:26  outline-width: 2px;
CollageItem:27  outline-offset: 2px;
Container:10  max-width: min(100dvw, 100%);
CropArea:4  @include ui.initByCustom('handleSize', 16px);
Field:173  @include ui.fontSize(16px);
FieldCounter:19  width: 1px;
FieldCounter:20  height: 1px;
Icon:11  @include ui.initByCustom('_width', ui.v('??width', #{calc(var(--sys-font-size, 16px) * #{ui.v('??_factor')})}));
InputCodeItem:5  flex-basis: 1px;
Progress:192  @include ui.initByCustom('circular.length', #{calc(2 * 3.1415926535 * 20px)});
ScrollSticky:36  height: 16px;
Skeleton:17  text-decoration-thickness: .64em !important;
TableFlexItem:6  flex-basis: 1px;
Window:98  height: 120vh;
Window:259  outline: 1px solid CanvasText;
Window:260  outline-offset: -1px;
===== zindex 62 строк, 34 компонентов
Arrow:31  z-index: 8;
Avatar:12  z-index: 4;
Avatar:23  z-index: 12;
Avatar:29  z-index: 16;
Badge:12  z-index: 4;
Checkbox:51  z-index: 4;
ClockDial:22  z-index: 16;
ClockDial:36  z-index: 4;
ClockDial:61  z-index: 12;
ClockDial:89  z-index: 16;
ClockDial:97  z-index: 4;
ClockDial:103  z-index: 24;
CollageBar:34  z-index: 4;
CollageItem:35  z-index: 4;
CollageItem:59  z-index: 2;
CropArea:9  z-index: 4;
CropArea:55  z-index: 4;
CropArea:110  z-index: 8;
DraggableWrapper:19  z-index: -1;
DraggableWrapper:32  z-index: 8;
DraggableWrapper:52  z-index: 7;
Dropzone:12  z-index: 8;
Dropzone:24  z-index: 18;
Field:127  z-index: 2;
Field:170  z-index: 8;
Field:180  z-index: 4;
Field:250  z-index: 16;
Field:293  z-index: 8;
Field:491  z-index: 4;
Icon:72  z-index: 16;
InputCodeItem:31  z-index: 4;
InputFileItem:52  z-index: 24;
List:9  z-index: 20;
ListItem:21  z-index: 4;
ListItem:36  z-index: 4;
ListItem:99  z-index: 4;
ListItem:146  z-index: 2;
Mask:28  z-index: 4;
Mask:103  z-index: 8;
MotionAxis:47  z-index: 1;
MotionFlip:16  z-index: 4;
MotionTransform:108  z-index: 1;
NavigationRailItem:27  z-index: 4;
NavigationRailItem:34  z-index: 4;
Progress:12  z-index: 16;
Ripple:6  z-index: 24;
ScrollSticky:25  z-index: 64;
SelectValue:5  z-index: 12;
SelectableArea:11  z-index: 8;
SelectableArea:42  z-index: 8;
Slider:34  z-index: 8;
Slider:48  z-index: 24;
Slider:64  z-index: 12;
Slider:83  z-index: 16;
Snackbar:6  z-index: 16384;
SnackbarItem:27  z-index: 48;
TabItem:41  z-index: 4;
Table:17  z-index: 24;
TableItem:55  z-index: 12;
TableItem:61  z-index: 16;
Tooltip:22  z-index: 999999;
Window:75  z-index: 24;
===== color 1 строк, 1 компонентов
Badge:34  mask-image: radial-gradient(circle at center, transparent 10%, white 20%);
===== syscolor 10 строк, 4 компонентов
CarouselPagination:64  background-color: GrayText;
CarouselPagination:68  background-color: Highlight;
CarouselPaginationItem:49  background-color: ButtonText;
CarouselPaginationItem:52  background-color: GrayText;
CarouselPaginationItem:56  background-color: Highlight;
CarouselPaginationItem:61  background-color: GrayText;
CarouselPaginationItem:65  outline-color: GrayText;
CarouselPaginationItem:69  outline-color: Highlight;
Cell:98  @include ui.outlineColor(Highlight);
Window:259  outline: 1px solid CanvasText;
===== fallback 11 строк, 7 компонентов
ClockPeriod:7  border-width: ui.v('??borderWidth', 1px);
ClockPeriod:26  border-bottom-width: ui.v('??borderWidth', 1px);
ClockPeriod:37  border-inline-end-width: ui.v('??borderWidth', 1px);
Image:142  font-size: ui.v('??font-size', 1.5em);
ListItem:121  contain-intrinsic-height: ui.v('??height', 40px);
ListItem:125  min-height: ui.v('??height', 40px);
MotionAxis:10  @include ui.initByCustom('transform', calc(ui.v('??dimension', 128px) * ui.v('??direction', 0) * ui.v('??previous', +1)));
ScrollSticky:30  height: ui.v('??scrollHeight', ui.v('??sys.scrollHeight', 24px));
Table:13  @include ui.initByCustom('_sys.sticky.top', #{ui.v('?sys.global.sticky.top', ui.v('?sys.sticky.top', 0px))});
TableFlexRecord:10  contain-intrinsic-height: ui.v('??sys.minHeight', ui.v('??minHeight', 32px));
TableFlexRecord:14  min-height: ui.v('??sys.minHeight', ui.v('??minHeight', 32px));
===== font 1 строк, 1 компонентов
Field:539  font-size: 0.9em;
===== time 29 строк, 6 компонентов
Mask:68  animation-duration: 0.001s;
Mask:75  animation-duration: 0.001s;
MotionAxis:33  transition: opacity 90ms ui.v('d.ref.transitionFunction.e40i0'),
MotionAxis:51  transition: opacity 210ms ui.v('d.ref.transitionFunction.e0i80') 90ms,
MotionTransform:78  transition: opacity 67ms linear 50ms;
MotionTransform:143  transition: opacity 67ms linear 50ms, visibility 67ms linear 50ms;
MotionTransform:167  transition: opacity 60ms linear 60ms;
MotionTransform:172  transition: opacity 60ms linear 60ms, visibility 60ms linear 60ms;
MotionTransform:187  transition-duration: 90ms;
MotionTransform:247  transition-delay: 0.1ms !important;
MotionTransform:248  transition-duration: 0.1ms !important;
Progress:6  @include ui.initByCustom('transitionDuration', 20s);
Progress:158  animation: #{ui.n('??linear-type3')} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) infinite;
Progress:159  animation-delay: 1.15s;
Progress:162  animation-duration: 6s;
Progress:163  animation-delay: 3.3s;
Progress:168  animation: #{ui.n('??linear-type2')} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
Progress:171  animation-duration: 6s;
Progress:181  animation: #{ui.n('??linear-type4')} 1.2s linear infinite;
Progress:184  animation-duration: 4s;
Progress:233  animation: #{ui.n('??circle-type2')} 2s linear infinite, #{ui.n('??circle-type3')} 1.5s ease-in-out infinite;
Progress:236  animation-duration: 6s, 4.5s;
Progress:246  animation: #{ui.n('??circle-type2')} 1.2s linear infinite;
Progress:249  animation-duration: 4s;
Skeleton:84  @include ui.initByCustom('animation', #{ui.n('??animationType1') ui.v('d.ref.transitionFunction.linear') 2.4s infinite});
Window:248  animation-delay: 0.1ms !important;
Window:249  animation-duration: 0.1ms !important;
Window:251  transition-delay: 0.1ms !important;
Window:252  transition-duration: 0.1ms !important;
all 50 of 127
===== properties.json
Snackbar ~origin.~topToBottom.transform-preparation translateY(-64px)
Snackbar ~origin.~bottomToTop.transform-preparation translateY(64px)
Snackbar ~origin.~rightToLeft.transform-preparation translateX(calc(64px * #{ui.isDir()}))
Snackbar ~origin.~leftToRight.transform-preparation translateX(calc(-64px * #{ui.isDir()}))
Window ~origin.~topToBottom.transform-preparation translateY(-64px)
Window ~origin.~rightToLeft.transform-preparation translateX(calc(64px * \#{ui.isDir()}))
Window ~origin.~bottomToTop.transform-preparation translateY(64px)
Window ~origin.~leftToRight.transform-preparation translateX(calc(-64px * \#{ui.isDir()}))
Window ~adaptive.~menu.#body.max-width 100dvw - ({??padding} * 2)
Window ~adaptive.~menu.#body.max-height 100dvh - ({??padding} * 6)
```
