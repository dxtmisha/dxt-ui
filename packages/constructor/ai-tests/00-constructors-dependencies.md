# Таблица конструкторов по зависимостям и статусу проверок

Анализ всех конструкторов из [`packages/constructor/src/constructors/`](../src/constructors) (от конструкторов без зависимостей к самым зависимым).

## Сводка

| Показатель | Значение |
| --- | --- |
| Всего конструкторов | **128** |
| Без зависимостей от других конструкторов | **37** |
| Максимальный уровень runtime-зависимостей | **7** |
| Runtime-циклы | **0** |
| Type-only циклы | **1** (`Collage ↔ CollageItem`) |
| Код-ревью пройдено (`Grade A`) | **47** / 128 |
| Код-ревью заблокировано / `Frozen` | **1** (`Cell`) |
| Визуальное тестирование пройдено (`0 ❌`) | **48** / 128 |
| Успешно пройдены **оба** (код-ревью + виз. тест) | **47** / 128 |

> Порядок сортировки: уровень runtime-зависимостей (`Уровень`), количество прямых runtime-зависимостей, общее количество прямых зависимостей (включая `type-only`), количество транзитивных зависимостей, далее по алфавиту.

## Полная таблица конструкторов

| # | Конструктор | Код-ревью | Визуальный тест | Оба | Уровень | Прямых завис. | Транзитив. | Прямые зависимости |
| ---: | --- | --- | --- | :---: | ---: | ---: | ---: | --- |
| 1 | [AlertLink](../src/constructors/AlertLink) | [✅ A — 100/100](./code_review_AlertLink.md) | [✅ 15 / ⚠️ 0 / ❌ 0](./AlertLink/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 2 | [Area](../src/constructors/Area) | [✅ A — 100/100](./code_review_Area.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./Area/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 3 | [Arrow](../src/constructors/Arrow) | [✅ A — 100/100](./code_review_Arrow.md) | [✅ 14 / ⚠️ 0 / ❌ 0](./Arrow/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 4 | [Bleed](../src/constructors/Bleed) | [✅ A — 100/100](./code_review_Bleed.md) | [✅ 10 / ⚠️ 2 / ❌ 0](./Bleed/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 5 | [CarouselPaginationItem](../src/constructors/CarouselPaginationItem) | [✅ A — 98/100](./CarouselPaginationItem/code_review_CarouselPaginationItem_entity.md) | [✅ 14 / ⚠️ 2 / ❌ 0](./CarouselPaginationItem/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 6 | [ClientOnly](../src/constructors/ClientOnly) | [✅ A — 100/100](./ClientOnly/code_review_ClientOnly_entity.md) | [✅ 7 / ⚠️ 0 / ❌ 0](./ClientOnly/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 7 | [ClockDial](../src/constructors/ClockDial) | [✅ A — 100/100](./ClockDial/code_review_ClockDial_entity.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./ClockDial/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 8 | [ClockPeriod](../src/constructors/ClockPeriod) | [✅ A — 100/100](./ClockPeriod/code_review_ClockPeriod_entity.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./ClockPeriod/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 9 | [ComponentOutlet](../src/constructors/ComponentOutlet) | [✅ A — 100/100](./ComponentOutlet/code_review_ComponentOutlet_entity.md) | [✅ 8 / ⚠️ 0 / ❌ 0](./ComponentOutlet/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 10 | [Container](../src/constructors/Container) | [✅ A — 100/100](./Container/code_review_Container_entity.md) | [✅ 7 / ⚠️ 0 / ❌ 0](./Container/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 11 | [CropArea](../src/constructors/CropArea) | [✅ A — 100/100](./CropArea/code_review_CropArea_entity.md) | [✅ 10 / ⚠️ 0 / ❌ 0](./CropArea/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 12 | [Divider](../src/constructors/Divider) | [✅ A — 100/100](./Divider/code_review_Divider_entity.md) | [✅ 16 / ⚠️ 4 / ❌ 0](./Divider/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 13 | [DraggableWrapper](../src/constructors/DraggableWrapper) | [✅ A — 100/100](./DraggableWrapper/code_review_DraggableWrapper_entity.md) | [✅ 56 / ⚠️ 4 / ❌ 0](./DraggableWrapper/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 14 | [Dummy](../src/constructors/Dummy) | — | — | — | 0 | 0 | 0 | — |
| 15 | [FieldCounter](../src/constructors/FieldCounter) | [✅ A — 99/100](./FieldCounter/code_review_FieldCounter_entity.md) | [✅ 14 / ⚠️ 0 / ❌ 0](./FieldCounter/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 16 | [Form](../src/constructors/Form) | [✅ A — 100/100](./Form/code_review_Form_entity.md) | [✅ 45 / ⚠️ 3 / ❌ 0](./Form/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 17 | [FormattedNumber](../src/constructors/FormattedNumber) | — | — | — | 0 | 0 | 0 | — |
| 18 | [FormattedUnit](../src/constructors/FormattedUnit) | — | — | — | 0 | 0 | 0 | — |
| 19 | [Grid](../src/constructors/Grid) | — | — | — | 0 | 0 | 0 | — |
| 20 | [GridItem](../src/constructors/GridItem) | — | — | — | 0 | 0 | 0 | — |
| 21 | [Headroom](../src/constructors/Headroom) | — | — | — | 0 | 0 | 0 | — |
| 22 | [HorizontalScroll](../src/constructors/HorizontalScroll) | — | — | — | 0 | 0 | 0 | — |
| 23 | [Image](../src/constructors/Image) | — | — | — | 0 | 0 | 0 | — |
| 24 | [InputFile](../src/constructors/InputFile) | — | — | — | 0 | 0 | 0 | — |
| 25 | [Mask](../src/constructors/Mask) | [✅ A — 99/100](./Mask/code_review_Mask_entity.md) | [✅ 16 / ⚠️ 1 / ❌ 0](./Mask/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 26 | [MotionAxis](../src/constructors/MotionAxis) | [✅ A — 100/100](./MotionAxis/code_review_MotionAxis_entity.md) | [✅ 18 / ⚠️ 1 / ❌ 0](./MotionAxis/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 27 | [MotionFlip](../src/constructors/MotionFlip) | [✅ A — 100/100](./MotionFlip/code_review_MotionFlip_entity.md) | [✅ 17 / ⚠️ 1 / ❌ 0](./MotionFlip/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 28 | [MotionSticky](../src/constructors/MotionSticky) | [✅ A — 100/100](./MotionSticky/code_review_MotionSticky_entity.md) | [✅ 20 / ⚠️ 4 / ❌ 0](./MotionSticky/test-report.md) | ✅ | 0 | 0 | 0 | — |
| 29 | [Progress](../src/constructors/Progress) | — | — | — | 0 | 0 | 0 | — |
| 30 | [Ripple](../src/constructors/Ripple) | — | — | — | 0 | 0 | 0 | — |
| 31 | [Scrollbar](../src/constructors/Scrollbar) | — | — | — | 0 | 0 | 0 | — |
| 32 | [ScrollSticky](../src/constructors/ScrollSticky) | — | — | — | 0 | 0 | 0 | — |
| 33 | [SelectableArea](../src/constructors/SelectableArea) | — | — | — | 0 | 0 | 0 | — |
| 34 | [Skeleton](../src/constructors/Skeleton) | — | — | — | 0 | 0 | 0 | — |
| 35 | [TextareaAutosize](../src/constructors/TextareaAutosize) | — | — | — | 0 | 0 | 0 | — |
| 36 | [TextDescription](../src/constructors/TextDescription) | — | — | — | 0 | 0 | 0 | — |
| 37 | [TextLabel](../src/constructors/TextLabel) | — | — | — | 0 | 0 | 0 | — |
| 38 | [PageArea](../src/constructors/PageArea) | — | — | — | 0 | 0 (+1 type) | 5 | `Block` *(type)* |
| 39 | [Actions](../src/constructors/Actions) | [✅ A — 99/100](./code_review_Actions.md) | [✅ 17 / ⚠️ 0 / ❌ 0](./Actions/test-report.md) | ✅ | 0 | 0 (+1 type) | 6 | `Button` *(type)* |
| 40 | [ChipGroup](../src/constructors/ChipGroup) | — | — | — | 0 | 0 (+1 type) | 7 | `Chip` *(type)* |
| 41 | [Collage](../src/constructors/Collage) | [✅ A — 100/100](./code_review_Collage.md) | [✅ 13 / ⚠️ 2 / ❌ 0](./Collage/test-report.md) | ✅ | 0 | 0 (+1 type) | 8 | `CollageItem` *(type)* |
| 42 | [Snackbar](../src/constructors/Snackbar) | — | — | — | 0 | 0 (+1 type) | 8 | `SnackbarItem` *(type)* |
| 43 | [ListGroup](../src/constructors/ListGroup) | — | — | — | 0 | 0 (+1 type) | 9 | `MotionTransform` *(type)* |
| 44 | [ButtonGroup](../src/constructors/ButtonGroup) | — | — | — | 0 | 0 (+2 type) | 6 | `Button` *(type)*, `Skeleton` *(type)* |
| 45 | [Pagination](../src/constructors/Pagination) | — | — | — | 0 | 0 (+3 type) | 24 | `Button` *(type)*, `Icon` *(type)*, `Menu` *(type)* |
| 46 | [BulletItem](../src/constructors/BulletItem) | — | — | — | 1 | 1 | 1 | `Skeleton` |
| 47 | [CarouselPagination](../src/constructors/CarouselPagination) | — | — | — | 1 | 1 | 1 | `CarouselPaginationItem` |
| 48 | [InputCodeItem](../src/constructors/InputCodeItem) | [✅ A — 100/100](./code_review_InputCodeItem.md) | [✅ 14 / ⚠️ 0 / ❌ 0](./InputCodeItem/test-report.md) | ✅ | 1 | 1 | 1 | `Skeleton` |
| 49 | [ProgressBar](../src/constructors/ProgressBar) | — | — | — | 1 | 1 | 1 | `Skeleton` |
| 50 | [SkeletonItem](../src/constructors/SkeletonItem) | — | — | — | 1 | 1 | 1 | `Skeleton` |
| 51 | [TableItem](../src/constructors/TableItem) | — | — | — | 1 | 1 | 1 | `Skeleton` |
| 52 | [Tooltip](../src/constructors/Tooltip) | — | — | — | 1 | 1 | 1 | `Arrow` |
| 53 | [Icon](../src/constructors/Icon) | — | — | — | 1 | 1 (+1 type) | 2 | `Skeleton`, `Image` *(type)* |
| 54 | [TabsNavigation](../src/constructors/TabsNavigation) | — | — | — | 1 | 1 (+1 type) | 9 | `HorizontalScroll`, `TabItem` *(type)* |
| 55 | [CarouselItem](../src/constructors/CarouselItem) | — | — | — | 1 | 2 | 2 | `Image`, `Skeleton` |
| 56 | [FieldMessage](../src/constructors/FieldMessage) | — | — | — | 1 | 2 | 2 | `FieldCounter`, `Skeleton` |
| 57 | [Slider](../src/constructors/Slider) | — | — | — | 1 | 2 | 2 | `Ripple`, `Skeleton` |
| 58 | [Placeholder](../src/constructors/Placeholder) | — | — | — | 1 | 2 | 7 | `Actions`, `Image` |
| 59 | [Window](../src/constructors/Window) | [✅ A — 95/100](./code_review_Window.md) | [✅ 24 / ⚠️ 3 / ❌ 0](./Window/test-report.md) | ✅ | 1 | 2 (+2 type) | 7 | `Image`, `Scrollbar`, `Button` *(type)*, `Icon` *(type)* |
| 60 | [FieldLabel](../src/constructors/FieldLabel) | — | — | — | 1 | 3 | 3 | `FieldCounter`, `Progress`, `Skeleton` |
| 61 | [ImageCrop](../src/constructors/ImageCrop) | — | — | — | 1 | 3 | 3 | `CropArea`, `Image`, `Progress` |
| 62 | [TableFlexItem](../src/constructors/TableFlexItem) | — | — | — | 2 | 1 | 2 | `TableItem` |
| 63 | [Header](../src/constructors/Header) | — | — | — | 2 | 1 | 3 | `Icon` |
| 64 | [Link](../src/constructors/Link) | — | — | — | 2 | 1 | 3 | `Icon` |
| 65 | [MotionTransform](../src/constructors/MotionTransform) | [✅ A — 94/100](./code_review_MotionTransform.md) | [✅ 16 / ⚠️ 1 / ❌ 0](./MotionTransform/test-report.md) | ✅ | 2 | 1 | 8 | `Window` |
| 66 | [Bullet](../src/constructors/Bullet) | [✅ A — 99/100](./code_review_Bullet.md) | [✅ 11 / ⚠️ 1 / ❌ 0](./Bullet/test-report.md) | ✅ | 2 | 1 (+1 type) | 2 | `BulletItem`, `Skeleton` *(type)* |
| 67 | [Anchor](../src/constructors/Anchor) | [✅ A — 99/100](./code_review_Anchor.md) | [✅ 15 / ⚠️ 0 / ❌ 0](./Anchor/test-report.md) | ✅ | 2 | 1 (+1 type) | 5 | `Tooltip`, `Icon` *(type)* |
| 68 | [SegmentControl](../src/constructors/SegmentControl) | [✅ A — 100/100](./code_review_SegmentControl.md) | [✅ 25 / ⚠️ 1 / ❌ 0](./SegmentControl/test-report.md) | ✅ | 2 | 1 (+2 type) | 11 | `TabsNavigation`, `HorizontalScroll` *(type)*, `SegmentControlItem` *(type)* |
| 69 | [List](../src/constructors/List) | — | — | — | 2 | 1 (+5 type) | 21 | `Window`, `Icon` *(type)*, `Input` *(type)*, `ListGroup` *(type)*, `ListItem` *(type)*, `ListMenu` *(type)* |
| 70 | [BreadcrumbItem](../src/constructors/BreadcrumbItem) | [✅ A — 100/100](./code_review_BreadcrumbItem.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./BreadcrumbItem/test-report.md) | ✅ | 2 | 2 | 3 | `Icon`, `Skeleton` |
| 71 | [Dropzone](../src/constructors/Dropzone) | — | — | — | 2 | 2 | 3 | `Icon`, `Skeleton` |
| 72 | [ListMenu](../src/constructors/ListMenu) | — | — | — | 2 | 2 | 10 | `ListGroup`, `Window` |
| 73 | [Tabs](../src/constructors/Tabs) | — | — | — | 2 | 2 (+1 type) | 11 | `MotionAxis`, `TabsNavigation`, `TabItem` *(type)* |
| 74 | [SelectValue](../src/constructors/SelectValue) | — | — | — | 2 | 2 (+2 type) | 10 | `Icon`, `Window`, `Chip` *(type)*, `ChipGroup` *(type)* |
| 75 | [InputCode](../src/constructors/InputCode) | [✅ A — 100/100](./code_review_InputCode.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./InputCode/test-report.md) | ✅ | 2 | 3 | 6 | `FieldLabel`, `FieldMessage`, `InputCodeItem` |
| 76 | [Button](../src/constructors/Button) | [✅ A — 98/100](./code_review_Button.md) | [✅ 17 / ⚠️ 1 / ❌ 0](./Button/test-report.md) | ✅ | 2 | 4 | 5 | `Icon`, `Progress`, `Ripple`, `Skeleton` |
| 77 | [Cell](../src/constructors/Cell) | [❌ C — 79/100 (P1)](./code_review_Cell.md) | [✅ 13 / ⚠️ 1 / ❌ 0](./Cell/test-report.md) | — | 2 | 4 | 5 | `Icon`, `Progress`, `Ripple`, `Skeleton` |
| 78 | [SliderField](../src/constructors/SliderField) | — | — | — | 2 | 4 | 9 | `FieldLabel`, `FieldMessage`, `Icon`, `Slider` |
| 79 | [Checkbox](../src/constructors/Checkbox) | — | — | — | 2 | 4 (+3 type) | 7 | `FieldMessage`, `Progress`, `Ripple`, `Skeleton`, `FieldCounter` *(type)*, `Icon` *(type)*, `Image` *(type)* |
| 80 | [Field](../src/constructors/Field) | [✅ A — 90/100](./code_review_Field.md) | [✅ 11 / ⚠️ 1 / ❌ 0](./Field/test-report.md) | ✅ | 2 | 5 (+1 type) | 7 | `FieldLabel`, `FieldMessage`, `Icon`, `Progress`, `Skeleton`, `FieldCounter` *(type)* |
| 81 | [Block](../src/constructors/Block) | [✅ A — 99/100](./code_review_Block.md) | [✅ 11 / ⚠️ 2 / ❌ 0](./Block/test-report.md) | ✅ | 3 | 1 (+1 type) | 4 | `Header`, `Icon` *(type)* |
| 82 | [Breadcrumbs](../src/constructors/Breadcrumbs) | [✅ A — 100/100](./code_review_Breadcrumbs.md) | [✅ 10 / ⚠️ 1 / ❌ 0](./Breadcrumbs/test-report.md) | ✅ | 3 | 1 (+1 type) | 4 | `BreadcrumbItem`, `Skeleton` *(type)* |
| 83 | [CollageBar](../src/constructors/CollageBar) | [✅ A — 98/100](./code_review_CollageBar.md) | [✅ 12 / ⚠️ 1 / ❌ 0](./CollageBar/test-report.md) | ✅ | 3 | 1 (+1 type) | 6 | `Button`, `Icon` *(type)* |
| 84 | [Surface](../src/constructors/Surface) | — | — | — | 3 | 1 (+1 type) | 6 | `Cell`, `Icon` *(type)* |
| 85 | [Chip](../src/constructors/Chip) | — | — | — | 3 | 1 (+2 type) | 6 | `Button`, `Icon` *(type)*, `Progress` *(type)* |
| 86 | [Accordion](../src/constructors/Accordion) | [✅ A — 95/100](./code_review_Accordion.md) | [✅ 22 / ⚠️ 2 / ❌ 0](./Accordion/test-report.md) | ✅ | 3 | 1 (+2 type) | 10 | `MotionTransform`, `Cell` *(type)*, `Icon` *(type)* |
| 87 | [NavigationList](../src/constructors/NavigationList) | — | — | — | 3 | 1 (+3 type) | 23 | `List`, `Icon` *(type)*, `Input` *(type)*, `NavigationItem` *(type)* |
| 88 | [Radio](../src/constructors/Radio) | — | — | — | 3 | 1 (+4 type) | 8 | `Checkbox`, `FieldCounter` *(type)*, `FieldMessage` *(type)*, `Image` *(type)*, `Progress` *(type)* |
| 89 | [InputSearch](../src/constructors/InputSearch) | — | — | — | 3 | 1 (+5 type) | 8 | `Field`, `FieldCounter` *(type)*, `FieldLabel` *(type)*, `FieldMessage` *(type)*, `Icon` *(type)*, `Progress` *(type)* |
| 90 | [NavigationRail](../src/constructors/NavigationRail) | — | — | — | 3 | 1 (+5 type) | 24 | `List`, `Icon` *(type)*, `ListMenu` *(type)*, `NavigationItem` *(type)*, `NavigationRailItem` *(type)*, `Window` *(type)* |
| 91 | [Textarea](../src/constructors/Textarea) | — | — | — | 3 | 1 (+6 type) | 9 | `Field`, `FieldCounter` *(type)*, `FieldLabel` *(type)*, `FieldMessage` *(type)*, `Icon` *(type)*, `Progress` *(type)*, `TextareaAutosize` *(type)* |
| 92 | [Switch](../src/constructors/Switch) | — | — | — | 3 | 2 (+4 type) | 8 | `Checkbox`, `Skeleton`, `FieldCounter` *(type)*, `FieldMessage` *(type)*, `Image` *(type)*, `Progress` *(type)* |
| 93 | [Input](../src/constructors/Input) | [✅ A — 100/100](./code_review_Input.md) | [✅ 14 / ⚠️ 2 / ❌ 0](./Input/test-report.md) | ✅ | 3 | 2 (+5 type) | 9 | `Field`, `Mask`, `FieldCounter` *(type)*, `FieldLabel` *(type)*, `FieldMessage` *(type)*, `Icon` *(type)*, `Progress` *(type)* |
| 94 | [Badge](../src/constructors/Badge) | [✅ A — 98/100](./code_review_Badge.md) | [✅ 6 / ⚠️ 2 / ❌ 0](./Badge/test-report.md) | ✅ | 3 | 3 | 6 | `Button`, `Icon`, `Skeleton` |
| 95 | [SnackbarItem](../src/constructors/SnackbarItem) | — | — | — | 3 | 3 | 7 | `Actions`, `Button`, `Icon` |
| 96 | [Bars](../src/constructors/Bars) | [✅ A — 99/100](./code_review_Bars.md) | [✅ 14 / ⚠️ 5 / ❌ 0](./Bars/test-report.md) | ✅ | 3 | 3 (+2 type) | 9 | `MotionTransform`, `Skeleton`, `Window`, `Button` *(type)*, `Icon` *(type)* |
| 97 | [InputFileDropzone](../src/constructors/InputFileDropzone) | — | — | — | 3 | 3 (+3 type) | 8 | `Dropzone`, `FieldLabel`, `FieldMessage`, `FieldCounter` *(type)*, `Icon` *(type)*, `Skeleton` *(type)* |
| 98 | [Alert](../src/constructors/Alert) | [✅ A — 100/100](./code_review_Alert.md) | [✅ 16 / ⚠️ 0 / ❌ 0](./Alert/test-report.md) | ✅ | 3 | 5 | 8 | `Actions`, `AlertLink`, `Button`, `Icon`, `Skeleton` |
| 99 | [InputFileItem](../src/constructors/InputFileItem) | — | — | — | 3 | 6 (+3 type) | 15 | `Button`, `Icon`, `Image`, `ImageCrop`, `Progress`, `Skeleton`, `CropArea` *(type)*, `Dialog` *(type)*, `Window` *(type)* |
| 100 | [InputImage](../src/constructors/InputImage) | [✅ A — 100/100](./code_review_InputImage.md) | [✅ 14 / ⚠️ 0 / ❌ 0](./InputImage/test-report.md) | ✅ | 3 | 6 (+4 type) | 13 | `Actions`, `Dropzone`, `FieldLabel`, `FieldMessage`, `Image`, `ImageCrop`, `CropArea` *(type)*, `FieldCounter` *(type)*, `Icon` *(type)*, `Skeleton` *(type)* |
| 101 | [Group](../src/constructors/Group) | — | — | — | 4 | 1 (+2 type) | 5 | `Block`, `Header` *(type)*, `Icon` *(type)* |
| 102 | [Page](../src/constructors/Page) | — | — | — | 4 | 1 (+2 type) | 5 | `Block`, `Header` *(type)*, `Icon` *(type)* |
| 103 | [Section](../src/constructors/Section) | — | — | — | 4 | 1 (+2 type) | 5 | `Block`, `Header` *(type)*, `Icon` *(type)* |
| 104 | [Menu](../src/constructors/Menu) | — | — | — | 4 | 2 (+2 type) | 23 | `Bars`, `Window`, `List` *(type)*, `ListItem` *(type)* |
| 105 | [Avatar](../src/constructors/Avatar) | [✅ A — 100/100](./code_review_Avatar.md) | [✅ 7 / ⚠️ 3 / ❌ 0](./Avatar/test-report.md) | ✅ | 4 | 3 | 7 | `Badge`, `Image`, `Skeleton` |
| 106 | [TableHeaderItem](../src/constructors/TableHeaderItem) | — | — | — | 4 | 3 (+1 type) | 10 | `Chip`, `TableItem`, `Tooltip`, `Icon` *(type)* |
| 107 | [Modal](../src/constructors/Modal) | — | — | — | 4 | 3 (+1 type) | 11 | `Actions`, `Bars`, `Window`, `Image` *(type)* |
| 108 | [InputSocial](../src/constructors/InputSocial) | — | — | — | 4 | 3 (+5 type) | 10 | `Field`, `Input`, `Mask`, `FieldCounter` *(type)*, `FieldLabel` *(type)*, `FieldMessage` *(type)*, `Icon` *(type)*, `Progress` *(type)* |
| 109 | [CollageItem](../src/constructors/CollageItem) | [✅ A — 98/100](./code_review_CollageItem.md) | [✅ 12 / ⚠️ 2 / ❌ 0](./CollageItem/test-report.md) | ✅ | 4 | 4 | 8 | `Collage`, `CollageBar`, `Icon`, `Image` |
| 110 | [NavigationRailItem](../src/constructors/NavigationRailItem) | — | — | — | 4 | 5 | 7 | `Badge`, `Icon`, `Progress`, `Ripple`, `Skeleton` |
| 111 | [TabItem](../src/constructors/TabItem) | [✅ Исправлено (до: C — 79/100)](./code_review_TabItem.md) | — | — | 4 | 5 | 7 | `Badge`, `Icon`, `Progress`, `Ripple`, `Skeleton` |
| 112 | [ListItem](../src/constructors/ListItem) | — | — | — | 4 | 5 (+2 type) | 11 | `Badge`, `Icon`, `Progress`, `Ripple`, `Skeleton`, `Checkbox` *(type)*, `Radio` *(type)* |
| 113 | [MenuCountry](../src/constructors/MenuCountry) | [✅ A — 99/100](./code_review_MenuCountry.md) | [✅ 16 / ⚠️ 0 / ❌ 0](./MenuCountry/test-report.md) | ✅ | 5 | 1 (+2 type) | 24 | `Menu`, `ListItem` *(type)*, `Window` *(type)* |
| 114 | [SegmentControlItem](../src/constructors/SegmentControlItem) | [✅ A — 98/100](./code_review_SegmentControlItem.md) | [✅ 14 / ⚠️ 2 / ❌ 0 / ⏭️ 1](./SegmentControlItem/test-report.md) | ✅ | 5 | 1 (+3 type) | 8 | `TabItem`, `Badge` *(type)*, `Icon` *(type)*, `Progress` *(type)* |
| 115 | [ActionSheet](../src/constructors/ActionSheet) | [✅ A — 97/100](./code_review_ActionSheet.md) | [✅ 15 / ⚠️ 2 / ❌ 0](./ActionSheet/test-report.md) | ✅ | 5 | 1 (+3 type) | 12 | `Modal`, `Actions` *(type)*, `Bars` *(type)*, `Window` *(type)* |
| 116 | [NavigationItem](../src/constructors/NavigationItem) | — | — | — | 5 | 1 (+5 type) | 12 | `ListItem`, `Badge` *(type)*, `Checkbox` *(type)*, `Icon` *(type)*, `Progress` *(type)*, `Radio` *(type)* |
| 117 | [TableRecord](../src/constructors/TableRecord) | — | — | — | 5 | 2 | 11 | `TableHeaderItem`, `TableItem` |
| 118 | [TableFlexHeaderItem](../src/constructors/TableFlexHeaderItem) | — | — | — | 5 | 2 (+3 type) | 12 | `TableFlexItem`, `TableHeaderItem`, `Chip` *(type)*, `Icon` *(type)*, `Tooltip` *(type)* |
| 119 | [Select](../src/constructors/Select) | — | — | — | 5 | 2 (+7 type) | 27 | `Field`, `Menu`, `FieldCounter` *(type)*, `FieldLabel` *(type)*, `FieldMessage` *(type)*, `Icon` *(type)*, `ListItem` *(type)*, `Progress` *(type)*, `SelectValue` *(type)* |
| 120 | [Dialog](../src/constructors/Dialog) | — | — | — | 5 | 4 (+3 type) | 12 | `Bars`, `Icon`, `Modal`, `Window`, `Actions` *(type)*, `Button` *(type)*, `Image` *(type)* |
| 121 | [TableFlexRecord](../src/constructors/TableFlexRecord) | — | — | — | 6 | 1 (+2 type) | 14 | `TableRecord`, `TableFlexHeaderItem` *(type)*, `TableFlexItem` *(type)* |
| 122 | [Table](../src/constructors/Table) | — | — | — | 6 | 1 (+3 type) | 13 | `TableRecord`, `ScrollSticky` *(type)*, `TableHeaderItem` *(type)*, `TableItem` *(type)* |
| 123 | [MenuLanguage](../src/constructors/MenuLanguage) | — | — | — | 6 | 2 | 25 | `Menu`, `MenuCountry` |
| 124 | [InputPhoneDialCode](../src/constructors/InputPhoneDialCode) | [✅ A — 98/100](./code_review_InputPhoneDialCode.md) | [✅ 15 / ⚠️ 0 / ❌ 0](./InputPhoneDialCode/test-report.md) | ✅ | 6 | 2 (+3 type) | 25 | `Button`, `MenuCountry`, `Icon` *(type)*, `Menu` *(type)*, `Window` *(type)* |
| 125 | [MenuButton](../src/constructors/MenuButton) | — | — | — | 6 | 2 (+3 type) | 28 | `Button`, `Select`, `Chip` *(type)*, `Icon` *(type)*, `Menu` *(type)* |
| 126 | [TableFlex](../src/constructors/TableFlex) | — | — | — | 7 | 1 (+3 type) | 17 | `Table`, `TableFlexHeaderItem` *(type)*, `TableFlexItem` *(type)*, `TableFlexRecord` *(type)* |
| 127 | [MenuChip](../src/constructors/MenuChip) | — | — | — | 7 | 2 (+3 type) | 29 | `Chip`, `MenuButton`, `Icon` *(type)*, `Menu` *(type)*, `Select` *(type)* |
| 128 | [InputPhone](../src/constructors/InputPhone) | [✅ A — 99/100](./code_review_InputPhone.md) | [✅ 26 / ⚠️ 0 / ❌ 0](./InputPhone/test-report.md) | ✅ | 7 | 3 (+6 type) | 26 | `Field`, `InputPhoneDialCode`, `Mask`, `FieldCounter` *(type)*, `FieldLabel` *(type)*, `FieldMessage` *(type)*, `Icon` *(type)*, `Progress` *(type)*, `Window` *(type)* |
