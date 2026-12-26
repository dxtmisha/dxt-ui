# Таблица конструкторов по зависимостям и статусу проверок

Анализ всех конструкторов из [`packages/constructor/src/constructors/`](../src/constructors) (от конструкторов без зависимостей к самым зависимым).

## Сводка

| Показатель | Значение |
| --- | --- |
| Всего конструкторов | **130** |
| Без зависимостей от других конструкторов | **38** |
| Максимальный уровень runtime-зависимостей | **7** |
| Runtime-циклы | **0** |
| Type-only циклы | **1** (`Collage ↔ CollageItem`) |
| Код-ревью пройдено (`Grade A`) | **129** / 130 |
| Код-ревью заблокировано / `Frozen` | **0** |
| Визуальное тестирование пройдено (`0 ❌`) | **126** / 130 |
| Успешно пройдены **оба** (код-ревью + виз. тест) | **126** / 130 |

> Порядок сортировки: уровень runtime-зависимостей (`Уровень`), количество прямых runtime-зависимостей, общее количество прямых зависимостей (включая `type-only`), количество транзитивных зависимостей, далее по алфавиту.
>
> **Не протест.** — сколько прямых зависимостей конструктора ещё не прошли визуальное тестирование (`0 ❌`). Формат как в «Прямых завис.»: runtime, в скобках `type-only`. `—` означает, что зависимостей нет.

## Полная таблица конструкторов

| # | Конструктор | Код-ревью | Визуальный тест | Оба | Уровень | Прямых завис. | Транзитив. | Не протест. | Прямые зависимости |
| ---: | --- | --- | --- | :---: | ---: | ---: | ---: | ---: | --- |
| 1 | [AlertLink](../src/constructors/AlertLink) | [✅ A — 100/100](./code_review_AlertLink.md) | [✅ 15 / ⚠️ 0 / ❌ 0](./AlertLink/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 2 | [Area](../src/constructors/Area) | [✅ A — 100/100](./code_review_Area.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./Area/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 3 | [Arrow](../src/constructors/Arrow) | [✅ A — 100/100](./code_review_Arrow.md) | [✅ 14 / ⚠️ 0 / ❌ 0](./Arrow/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 4 | [Bleed](../src/constructors/Bleed) | [✅ A — 100/100](./code_review_Bleed.md) | [✅ 10 / ⚠️ 2 / ❌ 0](./Bleed/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 5 | [CarouselPaginationItem](../src/constructors/CarouselPaginationItem) | [✅ A — 98/100](./CarouselPaginationItem/code_review_CarouselPaginationItem_entity.md) | [✅ 14 / ⚠️ 2 / ❌ 0](./CarouselPaginationItem/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 6 | [ClientOnly](../src/constructors/ClientOnly) | [✅ A — 100/100](./ClientOnly/code_review_ClientOnly_entity.md) | [✅ 7 / ⚠️ 0 / ❌ 0](./ClientOnly/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 7 | [ClockDial](../src/constructors/ClockDial) | [✅ A — 100/100](./ClockDial/code_review_ClockDial_entity.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./ClockDial/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 8 | [ClockPeriod](../src/constructors/ClockPeriod) | [✅ A — 100/100](./ClockPeriod/code_review_ClockPeriod_entity.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./ClockPeriod/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 9 | [ComponentOutlet](../src/constructors/ComponentOutlet) | [✅ A — 100/100](./ComponentOutlet/code_review_ComponentOutlet_entity.md) | [✅ 8 / ⚠️ 0 / ❌ 0](./ComponentOutlet/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 10 | [Container](../src/constructors/Container) | [✅ A — 100/100](./Container/code_review_Container_entity.md) | [✅ 7 / ⚠️ 0 / ❌ 0](./Container/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 11 | [CropArea](../src/constructors/CropArea) | [✅ A — 100/100](./CropArea/code_review_CropArea_entity.md) | [✅ 10 / ⚠️ 0 / ❌ 0](./CropArea/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 12 | [Divider](../src/constructors/Divider) | [✅ A — 100/100](./Divider/code_review_Divider_entity.md) | [✅ 16 / ⚠️ 4 / ❌ 0](./Divider/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 13 | [DraggableWrapper](../src/constructors/DraggableWrapper) | [✅ A — 100/100](./DraggableWrapper/code_review_DraggableWrapper_entity.md) | [✅ 56 / ⚠️ 4 / ❌ 0](./DraggableWrapper/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 14 | [Dummy](../src/constructors/Dummy) | [✅ A — 100/100](./Dummy/code_review_Dummy_entity.md) | [⚠️ 18 / ⚠️ 2 / ❌ 3](./Dummy/test-report.md) | — | 0 | 0 | 0 | — | — |
| 15 | [FieldCounter](../src/constructors/FieldCounter) | [✅ A — 99/100](./FieldCounter/code_review_FieldCounter_entity.md) | [✅ 14 / ⚠️ 0 / ❌ 0](./FieldCounter/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 16 | [Form](../src/constructors/Form) | [✅ A — 100/100](./Form/code_review_Form_entity.md) | [✅ 45 / ⚠️ 3 / ❌ 0](./Form/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 17 | [FormattedNumber](../src/constructors/FormattedNumber) | [✅ A — 98/100](./FormattedNumber/code_review_FormattedNumber_entity.md) | [✅ 13 / ⚠️ 1 / ❌ 0](./FormattedNumber/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 18 | [FormattedUnit](../src/constructors/FormattedUnit) | [✅ A — 95/100](./FormattedUnit/code_review_FormattedUnit_entity.md) | [✅ 16 / ⚠️ 1 / ❌ 0](./FormattedUnit/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 19 | [Grid](../src/constructors/Grid) | [✅ A — 96/100](./Grid/code_review_Grid_entity.md) | [✅ 13 / ⚠️ 0 / ❌ 0](./Grid/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 20 | [GridItem](../src/constructors/GridItem) | [✅ A — 98/100](./GridItem/code_review_GridItem_entity.md) | [✅ 15 / ⚠️ 0 / ❌ 0](./GridItem/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 21 | [Headroom](../src/constructors/Headroom) | [✅ A — 100/100](./Headroom/code_review_Headroom_entity.md) | [✅ 15 / ⚠️ 0 / ❌ 0](./Headroom/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 22 | [HorizontalScroll](../src/constructors/HorizontalScroll) | [✅ A — 100/100](./HorizontalScroll/code_review_HorizontalScroll_entity.md) | [✅ 12 / ⚠️ 1 / ❌ 0](./HorizontalScroll/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 23 | [Image](../src/constructors/Image) | [✅ A — 99/100](./Image/code_review_Image_entity.md) | [✅ 18 / ⚠️ 1 / ❌ 0](./Image/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 24 | [InputFile](../src/constructors/InputFile) | — | — | — | 0 | 0 | 0 | — | — |
| 25 | [Mask](../src/constructors/Mask) | [✅ A — 99/100](./Mask/code_review_Mask_entity.md) | [✅ 16 / ⚠️ 1 / ❌ 0](./Mask/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 26 | [MotionAxis](../src/constructors/MotionAxis) | [✅ A — 100/100](./MotionAxis/code_review_MotionAxis_entity.md) | [✅ 18 / ⚠️ 1 / ❌ 0](./MotionAxis/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 27 | [MotionFade](../src/constructors/MotionFade) | [✅ A — 96/100](./MotionFade/code_review_MotionFade_entity.md) | [✅ 29 / ⚠️ 0 / ❌ 0](./MotionFade/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 28 | [MotionFlip](../src/constructors/MotionFlip) | [✅ A — 100/100](./MotionFlip/code_review_MotionFlip_entity.md) | [✅ 17 / ⚠️ 1 / ❌ 0](./MotionFlip/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 29 | [MotionSticky](../src/constructors/MotionSticky) | [✅ A — 100/100](./MotionSticky/code_review_MotionSticky_entity.md) | [✅ 20 / ⚠️ 4 / ❌ 0](./MotionSticky/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 30 | [Progress](../src/constructors/Progress) | [✅ A — 100/100](./code_review_Progress.md) | [✅ 16 / ⚠️ 0 / ❌ 0](./Progress/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 31 | [Ripple](../src/constructors/Ripple) | [✅ A — 100/100](./Ripple/code_review_Ripple_entity.md) | [✅ 10 / ⚠️ 0 / ❌ 0](./Ripple/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 32 | [Scrollbar](../src/constructors/Scrollbar) | [✅ A — 100/100](./code_review_Scrollbar.md) | [✅ 13 / ⚠️ 0 / ❌ 0](./Scrollbar/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 33 | [ScrollSticky](../src/constructors/ScrollSticky) | [✅ A — 100/100](./code_review_ScrollSticky.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./ScrollSticky/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 34 | [SelectableArea](../src/constructors/SelectableArea) | [✅ A — 98/100](./SelectableArea/code_review_SelectableArea_entity.md) | [✅ 15 / ⚠️ 2 / ❌ 0](./SelectableArea/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 35 | [Skeleton](../src/constructors/Skeleton) | [✅ A — 100/100](./Skeleton/code_review_Skeleton_entity.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./Skeleton/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 36 | [TextareaAutosize](../src/constructors/TextareaAutosize) | [✅ A — 100/100](./TextareaAutosize/code_review_TextareaAutosize_entity.md) | [✅ 13 / ⚠️ 0 / ❌ 0](./TextareaAutosize/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 37 | [TextDescription](../src/constructors/TextDescription) | [✅ A — 100/100](./TextDescription/code_review_TextDescription_entity.md) | [✅ 9 / ⚠️ 0 / ❌ 0](./TextDescription/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 38 | [TextLabel](../src/constructors/TextLabel) | [✅ A — 100/100](./TextLabel/code_review_TextLabel_entity.md) | [✅ 9 / ⚠️ 0 / ❌ 0](./TextLabel/test-report.md) | ✅ | 0 | 0 | 0 | — | — |
| 39 | [PageArea](../src/constructors/PageArea) | [✅ A — 100/100](./PageArea/code_review_PageArea_entity.md) | [✅ 9 / ⚠️ 0 / ❌ 0](./PageArea/test-report.md) | ✅ | 0 | 0 (+1 type) | 5 | 0 | `Block` *(type)* |
| 40 | [Actions](../src/constructors/Actions) | [✅ A — 99/100](./code_review_Actions.md) | [✅ 17 / ⚠️ 0 / ❌ 0](./Actions/test-report.md) | ✅ | 0 | 0 (+1 type) | 6 | 0 | `Button` *(type)* |
| 41 | [ChipGroup](../src/constructors/ChipGroup) | [✅ A — 100/100](./code_review_ChipGroup.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./ChipGroup/test-report.md) | ✅ | 0 | 0 (+1 type) | 7 | 0 | `Chip` *(type)* |
| 42 | [Collage](../src/constructors/Collage) | [✅ A — 100/100](./code_review_Collage.md) | [✅ 13 / ⚠️ 2 / ❌ 0](./Collage/test-report.md) | ✅ | 0 | 0 (+1 type) | 8 | 0 | `CollageItem` *(type)* |
| 43 | [Snackbar](../src/constructors/Snackbar) | [✅ A — 100/100](./code_review_Snackbar.md) | [✅ 11 / ⚠️ 0 / ❌ 0](./Snackbar/test-report.md) · [Регресс 25.12](./Snackbar/test-report.md#1-итог) · [TC-INT-002](./Snackbar/test-report.md#tc-int-002) · [TC-INT-003](./Snackbar/test-report.md#tc-int-003) | ✅ | 0 | 0 (+1 type) | 8 | 0 | `SnackbarItem` *(type)* |
| 44 | [ListGroup](../src/constructors/ListGroup) | [✅ A — 100/100](./code_review_ListGroup.md) | [✅ 13 / ⚠️ 0 / ❌ 0](./ListGroup/test-report.md) | ✅ | 0 | 0 (+1 type) | 9 | 0 | `MotionTransform` *(type)* |
| 45 | [ButtonGroup](../src/constructors/ButtonGroup) | [✅ A — 100/100](./code_review_ButtonGroup.md) | [✅ 11 / ⚠️ 0 / ❌ 0](./ButtonGroup/test-report.md) | ✅ | 0 | 0 (+2 type) | 6 | 0 | `Button` *(type)*, `Skeleton` *(type)* |
| 46 | [Pagination](../src/constructors/Pagination) | [✅ A — 96/100](./Pagination/code_review_Pagination_entity.md) | [✅ 35 / ⚠️ 2 / ❌ 1](./Pagination/test-report.md) | — | 0 | 0 (+3 type) | 24 | 0 | `Button` *(type)*, `Icon` *(type)*, `Menu` *(type)* |
| 47 | [BulletItem](../src/constructors/BulletItem) | [✅ A — 100/100](./code_review_BulletItem.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./BulletItem/test-report.md) | ✅ | 1 | 1 | 1 | 0 | `Skeleton` |
| 48 | [CarouselPagination](../src/constructors/CarouselPagination) | [✅ A — 93/100](./CarouselPagination/code_review_CarouselPagination_entity.md) | [✅ 25 / ⚠️ 3 / ❌ 0](./CarouselPagination/test-report.md) | ✅ | 1 | 1 | 1 | 0 | `CarouselPaginationItem` |
| 49 | [InputCodeItem](../src/constructors/InputCodeItem) | [✅ A — 100/100](./code_review_InputCodeItem.md) | [✅ 14 / ⚠️ 0 / ❌ 0](./InputCodeItem/test-report.md) | ✅ | 1 | 1 | 1 | 0 | `Skeleton` |
| 50 | [ProgressBar](../src/constructors/ProgressBar) | [✅ A — 100/100](./code_review_ProgressBar.md) | [✅ 11 / ⚠️ 0 / ❌ 0](./ProgressBar/test-report.md) | ✅ | 1 | 1 | 1 | 0 | `Skeleton` |
| 51 | [SkeletonItem](../src/constructors/SkeletonItem) | [✅ A — 100/100](./SkeletonItem/code_review_SkeletonItem_entity.md) | [✅ 12 / ⚠️ 1 / ❌ 0](./SkeletonItem/test-report.md) | ✅ | 1 | 1 | 1 | 0 | `Skeleton` |
| 52 | [TableItem](../src/constructors/TableItem) | [✅ A — 96/100](./code_review_TableItem.md) | [✅ 21 / ⚠️ 2 / ❌ 0](./TableItem/test-report.md) | ✅ | 1 | 1 | 1 | 0 | `Skeleton` |
| 53 | [Tooltip](../src/constructors/Tooltip) | [✅ A — 95/100](./Tooltip/code_review_Tooltip_entity.md) | [✅ 46 / ⚠️ 1 / ❌ 0](./Tooltip/test-report.md) | ✅ | 1 | 1 | 1 | 0 | `Arrow` |
| 54 | [Icon](../src/constructors/Icon) | [✅ A — 100/100](./code_review_Icon.md) | [✅ 15 / ⚠️ 0 / ❌ 0](./Icon/test-report.md) | ✅ | 1 | 1 (+1 type) | 2 | 0 | `Skeleton`, `Image` *(type)* |
| 55 | [TabsNavigation](../src/constructors/TabsNavigation) | [✅ A — 100/100](./TabsNavigation/code_review_TabsNavigation_entity.md) | [✅ 14 / ⚠️ 2 / ❌ 0](./TabsNavigation/test-report.md) · [Регресс 25.12](./TabsNavigation/test-report.md#1-краткое-резюме) | ✅ | 1 | 1 (+1 type) | 9 | 0 | `HorizontalScroll`, `TabItem` *(type)* |
| 56 | [CarouselItem](../src/constructors/CarouselItem) | [✅ A — 100/100](./CarouselItem/code_review_CarouselItem_entity.md) | [✅ 25 / ⚠️ 2 / ❌ 0](./CarouselItem/test-report.md) | ✅ | 1 | 2 | 2 | 0 | `Image`, `Skeleton` |
| 57 | [FieldMessage](../src/constructors/FieldMessage) | [✅ A — 100/100](./code_review_FieldMessage.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./FieldMessage/test-report.md) | ✅ | 1 | 2 | 2 | 0 | `FieldCounter`, `Skeleton` |
| 58 | [Slider](../src/constructors/Slider) | [✅ A — 96/100](./Slider/code_review_Slider_entity.md) | [✅ 68 / ⚠️ 1 / ❌ 0](./Slider/test-report.md) | ✅ | 1 | 2 | 2 | 0 | `Ripple`, `Skeleton` |
| 59 | [Placeholder](../src/constructors/Placeholder) | [✅ A — 95/100](./code_review_Placeholder.md) | [✅ 7 / ⚠️ 3 / ❌ 0](./Placeholder/test-report.md) | ✅ | 1 | 2 | 7 | 0 | `Actions`, `Image` |
| 60 | [Window](../src/constructors/Window) | [✅ A — 95/100](./code_review_Window.md) | [✅ 24 / ⚠️ 3 / ❌ 0](./Window/test-report.md) | ✅ | 1 | 2 (+2 type) | 7 | 0 | `Image`, `Scrollbar`, `Button` *(type)*, `Icon` *(type)* |
| 61 | [FieldLabel](../src/constructors/FieldLabel) | [✅ A — 98/100](./FieldLabel/code_review_FieldLabel_entity.md) | [✅ 24 / ⚠️ 3 / ❌ 0](./FieldLabel/test-report.md) | ✅ | 1 | 3 | 3 | 0 | `FieldCounter`, `Progress`, `Skeleton` |
| 62 | [ImageCrop](../src/constructors/ImageCrop) | [✅ A — 99/100](./ImageCrop/code_review_ImageCrop_entity.md) | [✅ 25 / ⚠️ 2 / ❌ 0](./ImageCrop/test-report.md) | ✅ | 1 | 3 | 3 | 0 | `CropArea`, `Image`, `Progress` |
| 63 | [TableFlexItem](../src/constructors/TableFlexItem) | [✅ A — 96/100](./code_review_TableFlexItem.md) | [✅ 34 / ⚠️ 7 / ❌ 0](./TableFlexItem/test-report.md) | ✅ | 2 | 1 | 2 | 0 | `TableItem` |
| 64 | [Header](../src/constructors/Header) | [✅ A — 100/100](./Header/code_review_Header_entity.md) | [✅ 21 / ⚠️ 0 / ❌ 0](./Header/test-report.md) | ✅ | 2 | 1 | 3 | 0 | `Icon` |
| 65 | [Link](../src/constructors/Link) | [✅ A — 99/100](./Link/code_review_Link_entity.md) | [✅ 22 / ⚠️ 3 / ❌ 0](./Link/test-report.md) | ✅ | 2 | 1 | 3 | 0 | `Icon` |
| 66 | [MotionTransform](../src/constructors/MotionTransform) | [✅ A — 94/100](./code_review_MotionTransform.md) | [✅ 16 / ⚠️ 1 / ❌ 0](./MotionTransform/test-report.md) | ✅ | 2 | 1 | 8 | 0 | `Window` |
| 67 | [Bullet](../src/constructors/Bullet) | [✅ A — 99/100](./code_review_Bullet.md) | [✅ 11 / ⚠️ 1 / ❌ 0](./Bullet/test-report.md) | ✅ | 2 | 1 (+1 type) | 2 | 0 | `BulletItem`, `Skeleton` *(type)* |
| 68 | [Anchor](../src/constructors/Anchor) | [✅ A — 99/100](./code_review_Anchor.md) | [✅ 15 / ⚠️ 0 / ❌ 0](./Anchor/test-report.md) | ✅ | 2 | 1 (+1 type) | 5 | 0 | `Tooltip`, `Icon` *(type)* |
| 69 | [SegmentControl](../src/constructors/SegmentControl) | [✅ A — 100/100](./code_review_SegmentControl.md) | [✅ 25 / ⚠️ 1 / ❌ 0](./SegmentControl/test-report.md) | ✅ | 2 | 1 (+2 type) | 11 | 0 | `TabsNavigation`, `HorizontalScroll` *(type)*, `SegmentControlItem` *(type)* |
| 70 | [SelectValue](../src/constructors/SelectValue) | [✅ A — 98/100](./SelectValue/code_review_SelectValue_entity.md) | [✅ 22 / ⚠️ 2 / ❌ 0](./SelectValue/test-report.md) | ✅ | 2 | 1 (+3 type) | 10 | 0 | `Window`, `Chip` *(type)*, `ChipGroup` *(type)*, `Icon` *(type)* |
| 71 | [List](../src/constructors/List) | [✅ A — 99/100](./List/code_review_List_entity.md) | [✅ 41 / ⚠️ 2 / ❌ 0 / ⏭️ 1](./List/test-report.md) | ✅ | 2 | 1 (+5 type) | 21 | 0 | `Window`, `Icon` *(type)*, `Input` *(type)*, `ListGroup` *(type)*, `ListItem` *(type)*, `ListMenu` *(type)* |
| 72 | [BreadcrumbItem](../src/constructors/BreadcrumbItem) | [✅ A — 100/100](./code_review_BreadcrumbItem.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./BreadcrumbItem/test-report.md) | ✅ | 2 | 2 | 3 | 0 | `Icon`, `Skeleton` |
| 73 | [Dropzone](../src/constructors/Dropzone) | [✅ A — 100/100](./Dropzone/code_review_Dropzone_entity.md) | [✅ 22 / ⚠️ 1 / ❌ 0](./Dropzone/test-report.md) | ✅ | 2 | 2 | 3 | 0 | `Icon`, `Skeleton` |
| 74 | [ListMenu](../src/constructors/ListMenu) | [✅ A — 100/100](./ListMenu/code_review_ListMenu_entity.md) | [✅ 26 / ⚠️ 1 / ❌ 0](./ListMenu/test-report.md) | ✅ | 2 | 2 | 10 | 0 | `ListGroup`, `Window` |
| 75 | [Tabs](../src/constructors/Tabs) | [✅ A — 97/100](./Tabs/code_review_Tabs_entity.md) | [✅ 21 / ⚠️ 2 / ❌ 0](./Tabs/test-report.md) | ✅ | 2 | 2 (+1 type) | 11 | 0 | `MotionAxis`, `TabsNavigation`, `TabItem` *(type)* |
| 76 | [InputCode](../src/constructors/InputCode) | [✅ A — 100/100](./code_review_InputCode.md) | [✅ 12 / ⚠️ 0 / ❌ 0](./InputCode/test-report.md) | ✅ | 2 | 3 | 6 | 0 | `FieldLabel`, `FieldMessage`, `InputCodeItem` |
| 77 | [Button](../src/constructors/Button) | [✅ A — 98/100](./code_review_Button.md) | [✅ 17 / ⚠️ 1 / ❌ 0](./Button/test-report.md) | ✅ | 2 | 4 | 5 | 0 | `Icon`, `Progress`, `Ripple`, `Skeleton` |
| 78 | [Cell](../src/constructors/Cell) | [✅ A — 100/100](./Cell/code_review_Cell_entity.md) | [✅ 14 / ⚠️ 0 / ❌ 0](./Cell/test-report.md) | ✅ | 2 | 4 | 5 | 0 | `Icon`, `Progress`, `Ripple`, `Skeleton` |
| 79 | [SliderField](../src/constructors/SliderField) | [✅ A — 100/100](./SliderField/code_review_SliderField_entity.md) | [✅ 25 / ⚠️ 2 / ❌ 0](./SliderField/test-report.md) | ✅ | 2 | 4 | 9 | 0 | `FieldLabel`, `FieldMessage`, `Icon`, `Slider` |
| 80 | [Checkbox](../src/constructors/Checkbox) | [✅ A — 100/100](./Checkbox/code_review_Checkbox_entity.md) | [✅ 23 / ⚠️ 1 / ❌ 0](./Checkbox/test-report.md) | ✅ | 2 | 4 (+3 type) | 7 | 0 | `FieldMessage`, `Progress`, `Ripple`, `Skeleton`, `FieldCounter` *(type)*, `Icon` *(type)*, `Image` *(type)* |
| 81 | [Field](../src/constructors/Field) | [✅ A — 90/100](./code_review_Field.md) | [✅ 11 / ⚠️ 1 / ❌ 0](./Field/test-report.md) | ✅ | 2 | 5 (+1 type) | 7 | 0 | `FieldLabel`, `FieldMessage`, `Icon`, `Progress`, `Skeleton`, `FieldCounter` *(type)* |
| 82 | [Block](../src/constructors/Block) | [✅ A — 99/100](./code_review_Block.md) | [✅ 11 / ⚠️ 2 / ❌ 0](./Block/test-report.md) | ✅ | 3 | 1 (+1 type) | 4 | 0 | `Header`, `Icon` *(type)* |
| 83 | [Breadcrumbs](../src/constructors/Breadcrumbs) | [✅ A — 100/100](./code_review_Breadcrumbs.md) | [✅ 10 / ⚠️ 1 / ❌ 0](./Breadcrumbs/test-report.md) | ✅ | 3 | 1 (+1 type) | 4 | 0 | `BreadcrumbItem`, `Skeleton` *(type)* |
| 84 | [CollageBar](../src/constructors/CollageBar) | [✅ A — 98/100](./code_review_CollageBar.md) | [✅ 12 / ⚠️ 1 / ❌ 0](./CollageBar/test-report.md) | ✅ | 3 | 1 (+1 type) | 6 | 0 | `Button`, `Icon` *(type)* |
| 85 | [Surface](../src/constructors/Surface) | [✅ A — 100/100](./Surface/code_review_Surface_entity.md) | [✅ 14 / ⚠️ 2 / ❌ 0](./Surface/test-report.md) | ✅ | 3 | 1 (+1 type) | 6 | 0 | `Cell`, `Icon` *(type)* |
| 86 | [Chip](../src/constructors/Chip) | [✅ A — 100/100](./Chip/code_review_Chip_entity.md) | [✅ 14 / ⚠️ 0 / ❌ 0](./Chip/test-report.md) | ✅ | 3 | 1 (+2 type) | 6 | 0 | `Button`, `Icon` *(type)*, `Progress` *(type)* |
| 87 | [Accordion](../src/constructors/Accordion) | [✅ A — 95/100](./code_review_Accordion.md) | [✅ 22 / ⚠️ 2 / ❌ 0](./Accordion/test-report.md) | ✅ | 3 | 1 (+2 type) | 10 | 0 | `MotionTransform`, `Cell` *(type)*, `Icon` *(type)* |
| 88 | [NavigationList](../src/constructors/NavigationList) | [✅ A — 99/100](./NavigationList/code_review_NavigationList_entity.md) | [✅ 26 / ⚠️ 2 / ❌ 0](./NavigationList/test-report.md) | ✅ | 3 | 1 (+3 type) | 23 | 0 | `List`, `Icon` *(type)*, `Input` *(type)*, `NavigationItem` *(type)* |
| 89 | [Radio](../src/constructors/Radio) | [✅ A — 100/100](./Radio/code_review_Radio_entity.md) | [✅ 22 / ⚠️ 1 / ❌ 0](./Radio/test-report.md) | ✅ | 3 | 1 (+4 type) | 8 | 0 | `Checkbox`, `FieldCounter` *(type)*, `FieldMessage` *(type)*, `Image` *(type)*, `Progress` *(type)* |
| 90 | [InputSearch](../src/constructors/InputSearch) | [✅ A — 100/100](./InputSearch/code_review_InputSearch_entity.md) | [✅ 23 / ⚠️ 1 / ❌ 0](./InputSearch/test-report.md) | ✅ | 3 | 1 (+5 type) | 8 | 0 | `Field`, `FieldCounter` *(type)*, `FieldLabel` *(type)*, `FieldMessage` *(type)*, `Icon` *(type)*, `Progress` *(type)* |
| 91 | [NavigationRail](../src/constructors/NavigationRail) | [✅ A — 98/100](./NavigationRail/code_review_NavigationRail_entity.md) | [✅ 20 / ⚠️ 2 / ❌ 0](./NavigationRail/test-report.md) | ✅ | 3 | 1 (+5 type) | 24 | 0 | `List`, `Icon` *(type)*, `ListMenu` *(type)*, `NavigationItem` *(type)*, `NavigationRailItem` *(type)*, `Window` *(type)* |
| 92 | [Textarea](../src/constructors/Textarea) | [✅ A — 100/100](./Textarea/code_review_Textarea_entity.md) | [✅ 23 / ⚠️ 1 / ❌ 0](./Textarea/test-report.md) | ✅ | 3 | 1 (+6 type) | 9 | 0 | `Field`, `FieldCounter` *(type)*, `FieldLabel` *(type)*, `FieldMessage` *(type)*, `Icon` *(type)*, `Progress` *(type)*, `TextareaAutosize` *(type)* |
| 93 | [Switch](../src/constructors/Switch) | [✅ A — 98/100](./Switch/code_review_Switch_entity.md) | [✅ 21 / ⚠️ 2 / ❌ 0](./Switch/test-report.md) | ✅ | 3 | 2 (+4 type) | 8 | 0 | `Checkbox`, `Skeleton`, `FieldCounter` *(type)*, `FieldMessage` *(type)*, `Image` *(type)*, `Progress` *(type)* |
| 94 | [Input](../src/constructors/Input) | [✅ A — 100/100](./code_review_Input.md) | [✅ 14 / ⚠️ 2 / ❌ 0](./Input/test-report.md) | ✅ | 3 | 2 (+5 type) | 9 | 0 | `Field`, `Mask`, `FieldCounter` *(type)*, `FieldLabel` *(type)*, `FieldMessage` *(type)*, `Icon` *(type)*, `Progress` *(type)* |
| 95 | [Badge](../src/constructors/Badge) | [✅ A — 98/100](./code_review_Badge.md) | [✅ 6 / ⚠️ 2 / ❌ 0](./Badge/test-report.md) | ✅ | 3 | 3 | 6 | 0 | `Button`, `Icon`, `Skeleton` |
| 96 | [SnackbarItem](../src/constructors/SnackbarItem) | [✅ A — 98/100](./SnackbarItem/code_review_SnackbarItem_entity.md) | [✅ 18 / ⚠️ 1 / ❌ 0](./SnackbarItem/test-report.md) | ✅ | 3 | 3 | 7 | 0 | `Actions`, `Button`, `Icon` |
| 97 | [Bars](../src/constructors/Bars) | [✅ A — 99/100](./code_review_Bars.md) | [✅ 14 / ⚠️ 5 / ❌ 0](./Bars/test-report.md) | ✅ | 3 | 3 (+2 type) | 9 | 0 | `MotionTransform`, `Skeleton`, `Window`, `Button` *(type)*, `Icon` *(type)* |
| 98 | [InputFileDropzone](../src/constructors/InputFileDropzone) | [✅ A — 99/100](./InputFileDropzone/code_review_InputFileDropzone_entity.md) | [✅ 22 / ⚠️ 1 / ❌ 0](./InputFileDropzone/test-report.md) | ✅ | 3 | 3 (+3 type) | 8 | 0 | `Dropzone`, `FieldLabel`, `FieldMessage`, `FieldCounter` *(type)*, `Icon` *(type)*, `Skeleton` *(type)* |
| 99 | [Alert](../src/constructors/Alert) | [✅ A — 100/100](./code_review_Alert.md) | [✅ 16 / ⚠️ 0 / ❌ 0](./Alert/test-report.md) | ✅ | 3 | 5 | 8 | 0 | `Actions`, `AlertLink`, `Button`, `Icon`, `Skeleton` |
| 100 | [InputFileItem](../src/constructors/InputFileItem) | [✅ A — 98/100](./InputFileItem/code_review_InputFileItem_entity.md) | [✅ 22 / ⚠️ 1 / ❌ 0](./InputFileItem/test-report.md) | ✅ | 3 | 6 (+3 type) | 15 | 0 | `Button`, `Icon`, `Image`, `ImageCrop`, `Progress`, `Skeleton`, `CropArea` *(type)*, `Dialog` *(type)*, `Window` *(type)* |
| 101 | [InputImage](../src/constructors/InputImage) | [✅ A — 100/100](./code_review_InputImage.md) | [✅ 14 / ⚠️ 0 / ❌ 0](./InputImage/test-report.md) | ✅ | 3 | 6 (+4 type) | 13 | 0 | `Actions`, `Dropzone`, `FieldLabel`, `FieldMessage`, `Image`, `ImageCrop`, `CropArea` *(type)*, `FieldCounter` *(type)*, `Icon` *(type)*, `Skeleton` *(type)* |
| 102 | [Group](../src/constructors/Group) | [✅ A — 100/100](./Group/code_review_Group_entity.md) | [✅ 22 / ⚠️ 3 / ❌ 0](./Group/test-report.md) | ✅ | 4 | 1 (+2 type) | 5 | 0 | `Block`, `Header` *(type)*, `Icon` *(type)* |
| 103 | [Page](../src/constructors/Page) | [✅ A — 100/100](./Page/code_review_Page_entity.md) | [✅ 20 / ⚠️ 1 / ❌ 0](./Page/test-report.md) | ✅ | 4 | 1 (+2 type) | 5 | 0 | `Block`, `Header` *(type)*, `Icon` *(type)* |
| 104 | [Section](../src/constructors/Section) | [✅ A — 100/100](./Section/code_review_Section_entity.md) | [✅ 19 / ⚠️ 1 / ❌ 0](./Section/test-report.md) | ✅ | 4 | 1 (+2 type) | 5 | 0 | `Block`, `Header` *(type)*, `Icon` *(type)* |
| 105 | [Menu](../src/constructors/Menu) | [✅ A — 98/100](./Menu/code_review_Menu_entity.md) | [✅ 24 / ⚠️ 1 / ❌ 0](./Menu/test-report.md) | ✅ | 4 | 2 (+2 type) | 23 | 0 | `Bars`, `Window`, `List` *(type)*, `ListItem` *(type)* |
| 106 | [Avatar](../src/constructors/Avatar) | [✅ A — 100/100](./code_review_Avatar.md) | [✅ 7 / ⚠️ 3 / ❌ 0](./Avatar/test-report.md) | ✅ | 4 | 3 | 7 | 0 | `Badge`, `Image`, `Skeleton` |
| 107 | [TableHeaderItem](../src/constructors/TableHeaderItem) | [✅ A — 99/100](./TableHeaderItem/code_review_TableHeaderItem_entity.md) | [✅ 21 / ⚠️ 1 / ❌ 0](./TableHeaderItem/test-report.md) | ✅ | 4 | 3 (+1 type) | 10 | 0 | `Chip`, `TableItem`, `Tooltip`, `Icon` *(type)* |
| 108 | [Modal](../src/constructors/Modal) | [✅ A — 100/100](./Modal/code_review_Modal_entity.md) | [✅ 29 / ⚠️ 0 / ❌ 0](./Modal/test-report.md) | ✅ | 4 | 3 (+1 type) | 11 | 0 | `Actions`, `Bars`, `Window`, `Image` *(type)* |
| 109 | [InputSocial](../src/constructors/InputSocial) | [✅ A — 98/100](./InputSocial/code_review_InputSocial_entity.md) | [✅ 15 / ⚠️ 3 / ❌ 0](./InputSocial/test-report.md) | ✅ | 4 | 3 (+5 type) | 10 | 0 | `Field`, `Input`, `Mask`, `FieldCounter` *(type)*, `FieldLabel` *(type)*, `FieldMessage` *(type)*, `Icon` *(type)*, `Progress` *(type)* |
| 110 | [CollageItem](../src/constructors/CollageItem) | [✅ A — 98/100](./code_review_CollageItem.md) | [✅ 12 / ⚠️ 2 / ❌ 0](./CollageItem/test-report.md) | ✅ | 4 | 4 | 8 | 0 | `Collage`, `CollageBar`, `Icon`, `Image` |
| 111 | [NavigationRailItem](../src/constructors/NavigationRailItem) | [✅ A — 98/100](./NavigationRailItem/code_review_NavigationRailItem_entity.md) | [✅ 25 / ⚠️ 1 / ❌ 0](./NavigationRailItem/test-report.md) | ✅ | 4 | 5 | 7 | 0 | `Badge`, `Icon`, `Progress`, `Ripple`, `Skeleton` |
| 112 | [TabItem](../src/constructors/TabItem) | [✅ A — 98/100](./TabItem/code_review_TabItem_entity.md) | [✅ 36 / ⚠️ 3 / ❌ 0 / ⏭️ 1](./TabItem/test-report.md) | ✅ | 4 | 5 | 7 | 0 | `Badge`, `Icon`, `Progress`, `Ripple`, `Skeleton` |
| 113 | [NavigationPanel](../src/constructors/NavigationPanel) | [✅ A — 94/100](./NavigationPanel/code_review_NavigationPanel.md) | [⚠️ 42 / ⚠️ 2 / ❌ 1](./NavigationPanel/test-report.md) | — | 4 | 5 (+1 type) | 28 | 0 | `Icon`, `MotionAxis`, `MotionFade`, `NavigationList`, `NavigationRail`, `NavigationItem` *(type)* |
| 114 | [ListItem](../src/constructors/ListItem) | [✅ A — 99/100](./ListItem/code_review_ListItem_entity.md) | [✅ 23 / ⚠️ 1 / ❌ 0](./ListItem/test-report.md) | ✅ | 4 | 5 (+2 type) | 11 | 0 | `Badge`, `Icon`, `Progress`, `Ripple`, `Skeleton`, `Checkbox` *(type)*, `Radio` *(type)* |
| 115 | [MenuCountry](../src/constructors/MenuCountry) | [✅ A — 99/100](./code_review_MenuCountry.md) | [✅ 16 / ⚠️ 0 / ❌ 0](./MenuCountry/test-report.md) | ✅ | 5 | 1 (+2 type) | 24 | 0 | `Menu`, `ListItem` *(type)*, `Window` *(type)* |
| 116 | [SegmentControlItem](../src/constructors/SegmentControlItem) | [✅ A — 98/100](./code_review_SegmentControlItem.md) | [✅ 14 / ⚠️ 2 / ❌ 0 / ⏭️ 1](./SegmentControlItem/test-report.md) | ✅ | 5 | 1 (+3 type) | 8 | 0 | `TabItem`, `Badge` *(type)*, `Icon` *(type)*, `Progress` *(type)* |
| 117 | [ActionSheet](../src/constructors/ActionSheet) | [✅ A — 97/100](./code_review_ActionSheet.md) | [✅ 15 / ⚠️ 2 / ❌ 0](./ActionSheet/test-report.md) | ✅ | 5 | 1 (+3 type) | 12 | 0 | `Modal`, `Actions` *(type)*, `Bars` *(type)*, `Window` *(type)* |
| 118 | [NavigationItem](../src/constructors/NavigationItem) | [✅ A — 99/100](./NavigationItem/code_review_NavigationItem_entity.md) | [✅ 20 / ⚠️ 1 / ❌ 0](./NavigationItem/test-report.md) | ✅ | 5 | 1 (+5 type) | 12 | 0 | `ListItem`, `Badge` *(type)*, `Checkbox` *(type)*, `Icon` *(type)*, `Progress` *(type)*, `Radio` *(type)* |
| 119 | [TableRecord](../src/constructors/TableRecord) | [✅ A — 99/100](./TableRecord/code_review_TableRecord_entity.md) | [✅ 24 / ⚠️ 2 / ❌ 0](./TableRecord/test-report.md) | ✅ | 5 | 2 | 11 | 0 | `TableHeaderItem`, `TableItem` |
| 120 | [TableFlexHeaderItem](../src/constructors/TableFlexHeaderItem) | [✅ A — 99/100](./TableFlexHeaderItem/code_review_TableFlexHeaderItem_entity.md) | [✅ 20 / ⚠️ 1 / ❌ 0](./TableFlexHeaderItem/test-report.md) | ✅ | 5 | 2 (+3 type) | 12 | 0 | `TableFlexItem`, `TableHeaderItem`, `Chip` *(type)*, `Icon` *(type)*, `Tooltip` *(type)* |
| 121 | [Select](../src/constructors/Select) | [✅ A — 99/100](./Select/code_review_Select_entity.md) | [✅ 24 / ⚠️ 2 / ❌ 0](./Select/test-report.md) | ✅ | 5 | 2 (+7 type) | 27 | 0 | `Field`, `Menu`, `FieldCounter` *(type)*, `FieldLabel` *(type)*, `FieldMessage` *(type)*, `Icon` *(type)*, `ListItem` *(type)*, `Progress` *(type)*, `SelectValue` *(type)* |
| 122 | [Dialog](../src/constructors/Dialog) | [✅ A — 98/100](./Dialog/code_review_Dialog_entity.md) | [✅ 23 / ⚠️ 2 / ❌ 0](./Dialog/test-report.md) | ✅ | 5 | 4 (+3 type) | 12 | 0 | `Bars`, `Icon`, `Modal`, `Window`, `Actions` *(type)*, `Button` *(type)*, `Image` *(type)* |
| 123 | [TableFlexRecord](../src/constructors/TableFlexRecord) | [✅ A — 100/100](./TableFlexRecord/code_review_TableFlexRecord_entity.md) | [✅ 32 / ⚠️ 2 / ❌ 0](./TableFlexRecord/test-report.md) | ✅ | 6 | 1 (+2 type) | 14 | 0 | `TableRecord`, `TableFlexHeaderItem` *(type)*, `TableFlexItem` *(type)* |
| 124 | [Table](../src/constructors/Table) | [✅ A — 100/100](./Table/code_review_Table_entity.md) | [✅ 22 / ⚠️ 1 / ❌ 0](./Table/test-report.md) | ✅ | 6 | 1 (+3 type) | 13 | 0 | `TableRecord`, `ScrollSticky` *(type)*, `TableHeaderItem` *(type)*, `TableItem` *(type)* |
| 125 | [MenuLanguage](../src/constructors/MenuLanguage) | [✅ A — 100/100](./MenuLanguage/code_review_MenuLanguage_entity.md) | [✅ 27 / ⚠️ 2 / ❌ 0](./MenuLanguage/test-report.md) | ✅ | 6 | 2 | 25 | 0 | `Menu`, `MenuCountry` |
| 126 | [InputPhoneDialCode](../src/constructors/InputPhoneDialCode) | [✅ A — 98/100](./code_review_InputPhoneDialCode.md) | [✅ 15 / ⚠️ 0 / ❌ 0](./InputPhoneDialCode/test-report.md) | ✅ | 6 | 2 (+3 type) | 25 | 0 | `Button`, `MenuCountry`, `Icon` *(type)*, `Menu` *(type)*, `Window` *(type)* |
| 127 | [MenuButton](../src/constructors/MenuButton) | [✅ A — 98/100](./MenuButton/code_review_MenuButton_entity.md) | [✅ 23 / ⚠️ 2 / ❌ 0](./MenuButton/test-report.md) | ✅ | 6 | 2 (+3 type) | 28 | 0 | `Button`, `Select`, `Chip` *(type)*, `Icon` *(type)*, `Menu` *(type)* |
| 128 | [TableFlex](../src/constructors/TableFlex) | [✅ A — 99/100](./TableFlex/code_review_TableFlex_entity.md) | [✅ 21 / ⚠️ 2 / ❌ 0](./TableFlex/test-report.md) | ✅ | 7 | 1 (+3 type) | 17 | 0 | `Table`, `TableFlexHeaderItem` *(type)*, `TableFlexItem` *(type)*, `TableFlexRecord` *(type)* |
| 129 | [MenuChip](../src/constructors/MenuChip) | [✅ A — 98/100](./MenuChip/code_review_MenuChip_entity.md) | [✅ 29 / ⚠️ 3 / ❌ 0](./MenuChip/test-report.md) | ✅ | 7 | 2 (+3 type) | 29 | 0 | `Chip`, `MenuButton`, `Icon` *(type)*, `Menu` *(type)*, `Select` *(type)* |
| 130 | [InputPhone](../src/constructors/InputPhone) | [✅ A — 99/100](./code_review_InputPhone.md) | [✅ 26 / ⚠️ 0 / ❌ 0](./InputPhone/test-report.md) | ✅ | 7 | 3 (+6 type) | 26 | 0 | `Field`, `InputPhoneDialCode`, `Mask`, `FieldCounter` *(type)*, `FieldLabel` *(type)*, `FieldMessage` *(type)*, `Icon` *(type)*, `Progress` *(type)*, `Window` *(type)* |
