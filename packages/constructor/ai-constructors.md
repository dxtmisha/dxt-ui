# Constructor Dependency Levels

Complete topological list of all **125** component constructors in `packages/constructor/src/constructors/`, ordered from **Level 0** (constructors with zero constructor dependencies) up to **Level 11**.

Dependency levels are computed from all direct inter-constructor references across TypeScript (`.ts`, `.tsx` — both runtime and type imports) and SCSS (`style.scss` `@use` / `@import`), excluding `__tests__/`.

> **Note (`CollageItem` / `Collage`)**: `Collage` composes `CollageItem`, while `CollageItem/basicTypes.ts` holds a type-only reference to `Collage/basicTypes.ts`. Breaking that type-only back-edge places `CollageItem` at **Level 4** and `Collage` at **Level 5**.

---

## Summary by Level

| Level | Count | Description |
| :---: | :---: | :--- |
| **Level 0** | 37 | Leaf constructors with zero dependencies on other constructors |
| **Level 1** | 12 | Depend only on Level 0 constructors |
| **Level 2** | 12 | Depend on constructors up to Level 1 |
| **Level 3** | 15 | Depend on constructors up to Level 2 |
| **Level 4** | 16 | Depend on constructors up to Level 3 |
| **Level 5** | 11 | Depend on constructors up to Level 4 |
| **Level 6** | 6 | Depend on constructors up to Level 5 |
| **Level 7** | 4 | Depend on constructors up to Level 6 |
| **Level 8** | 4 | Depend on constructors up to Level 7 |
| **Level 9** | 3 | Depend on constructors up to Level 8 |
| **Level 10** | 3 | Depend on constructors up to Level 9 |
| **Level 11** | 2 | Top-level composite constructors (depend up to Level 10) |
| **Total** | **125** | |

---

## Level 0 (37) — No Constructor Dependencies

1. + `AlertLink`
2. + `Area`
3. + `Arrow`
4. + `Bleed`
5. + `CarouselPagination`
6. + `ClientOnly`
7. + `ClockDial`
8. + `ClockPeriod`
9. + `ComponentOutlet`
10. + `Container`
11. + `CropArea`
12. + `Divider`
13. + `DraggableWrapper`
14. + `Dummy`
15. + `FieldCounter`
16. + `Form`
17. + `FormattedNumber`
18. + `FormattedUnit`
19. + `Grid`
20. + `GridItem`
21. + `Headroom`
22. + `HorizontalScroll`
23. + `Image`
24. - `InputFile`
25. + `Mask`
26. + `MotionAxis`
27. + `MotionFlip`
28. + `MotionSticky`
29. + `Progress`
30. + `Ripple`
31. + `ScrollSticky`
32. + `Scrollbar`
33. + `SelectableArea`
34. + `Skeleton`
35. + `TextDescription`
36. + `TextLabel`
37. + `TextareaAutosize`

---

## Level 1 (12)

1. + `BulletItem` → `Skeleton`
2. + `CarouselItem` → `Image`, `Skeleton`
3. + `FieldLabel` → `FieldCounter`, `Progress`, `Skeleton`
4. + `FieldMessage` → `FieldCounter`, `Skeleton`
5. + `Icon` → `Image`, `Skeleton`
6. + `ImageCrop` → `CropArea`, `Image`, `Progress`
7. `InputCodeItem` → `Skeleton`
8. `ProgressBar` → `Skeleton`
9. `SkeletonItem` → `Skeleton`
10. `Slider` → `Ripple`, `Skeleton`
11. `TableItem` → `Skeleton`
12. `Tooltip` → `Arrow`

---

## Level 2 (12)

1. `Anchor` → `Icon`, `Tooltip`
2. `BreadcrumbItem` → `Icon`, `Skeleton`
3. `Bullet` → `BulletItem`, `Skeleton`
4. `Button` → `Icon`, `Progress`, `Ripple`, `Skeleton`
5. `Cell` → `Icon`, `Progress`, `Ripple`, `Skeleton`
6. `Checkbox` → `FieldCounter`, `FieldMessage`, `Icon`, `Image`, `Progress`, `Ripple`, `Skeleton`
7. `Dropzone` → `Icon`, `Skeleton`
8. `Field` → `FieldCounter`, `FieldLabel`, `FieldMessage`, `Icon`, `Progress`, `Skeleton`
9. `Header` → `Icon`
10. `InputCode` → `FieldLabel`, `FieldMessage`, `InputCodeItem`
11. `SliderField` → `FieldLabel`, `FieldMessage`, `Icon`, `Slider`
12. `TableFlexItem` → `TableItem`

---

## Level 3 (15)

1. `Actions` → `Button`
2. `Badge` → `Button` *(SCSS)*, `Icon`
3. `Block` → `Header`, `Icon`
4. `Breadcrumbs` → `BreadcrumbItem`, `Skeleton`
5. `ButtonGroup` → `Button`, `Skeleton`
6. `Chip` → `Button`, `Icon`, `Progress`
7. `CollageBar` → `Button`, `Icon`
8. `Input` → `Field`, `FieldCounter`, `FieldLabel`, `FieldMessage`, `Icon`, `Mask`, `Progress`
9. `InputFileDropzone` → `Dropzone`, `FieldCounter`, `FieldLabel`, `FieldMessage`, `Icon`, `Skeleton`
10. `InputSearch` → `Field`, `FieldCounter`, `FieldLabel`, `FieldMessage`, `Icon`, `Progress`
11. `InputSocial` → `Field`, `FieldCounter`, `FieldLabel`, `FieldMessage`, `Icon`, `Mask`, `Progress`
12. `Radio` → `Checkbox`, `FieldCounter`, `FieldMessage`, `Image`, `Progress`
13. `Switch` → `Checkbox`, `FieldCounter`, `FieldMessage`, `Image`, `Progress`, `Skeleton`
14. `Textarea` → `Field`, `FieldCounter`, `FieldLabel`, `FieldMessage`, `Icon`, `Progress`, `TextareaAutosize`
15. `Window` → `Button`, `Icon`, `Image`, `Scrollbar`

---

## Level 4 (16)

1. `Alert` → `Actions`, `AlertLink`, `Button`, `Icon`
2. `Avatar` → `Badge`, `Image`, `Skeleton`
3. `ChipGroup` → `Chip`
4. `CollageItem` → `CollageBar`, `Icon`, `Image` *(type-only ref: `Collage`)*
5. `Group` → `Block`, `Header`, `Icon`
6. `InputImage` → `Actions`, `CropArea`, `Dropzone`, `FieldCounter`, `FieldLabel`, `FieldMessage`, `Icon`, `Image`, `ImageCrop`, `Skeleton`
7. `ListItem` → `Badge`, `Checkbox`, `Icon`, `Progress`, `Radio`, `Ripple`, `Skeleton`
8. `MotionTransform` → `Window`
9. `NavigationRailItem` → `Badge`, `Icon`, `Progress`, `Ripple`, `Skeleton`
10. `Page` → `Block`, `Header`, `Icon`
11. `PageArea` → `Block`
12. `Placeholder` → `Actions`, `Image`
13. `Section` → `Block`, `Header`, `Icon`
14. `SnackbarItem` → `Actions`, `Button`, `Icon`
15. `TabItem` → `Badge`, `Icon`, `Progress`, `Ripple`, `Skeleton`
16. `TableHeaderItem` → `Chip`, `Icon`, `Skeleton`, `TableItem`, `Tooltip`

---

## Level 5 (11)

1. `Accordion` → `Cell`, `Icon`, `MotionTransform`
2. `Bars` → `Button`, `Icon`, `MotionTransform`, `Skeleton`, `Window`
3. `Collage` → `CollageItem`
4. `ListGroup` → `MotionTransform`
5. `NavigationItem` → `Badge`, `Checkbox`, `Icon`, `ListItem`, `Progress`, `Radio`
6. `SegmentControlItem` → `Badge`, `Icon`, `Progress`, `TabItem`
7. `SelectValue` → `Chip`, `ChipGroup`, `Icon`, `Window`
8. `Snackbar` → `SnackbarItem`
9. `TableFlexHeaderItem` → `Chip`, `Icon`, `TableFlexItem` *(SCSS)*, `TableHeaderItem`, `Tooltip`
10. `TableRecord` → `TableHeaderItem`, `TableItem`
11. `TabsNavigation` → `HorizontalScroll`, `TabItem`

---

## Level 6 (6)

1. `ListMenu` → `ListGroup`, `Window`
2. `Modal` → `Actions`, `Bars`, `Image`, `Window`
3. `SegmentControl` → `HorizontalScroll`, `SegmentControlItem`, `TabsNavigation`
4. `Table` → `ScrollSticky`, `TableHeaderItem`, `TableItem`, `TableRecord`
5. `TableFlexRecord` → `TableFlexHeaderItem`, `TableFlexItem`, `TableHeaderItem`, `TableItem`, `TableRecord`
6. `Tabs` → `MotionAxis`, `TabItem`, `TabsNavigation`

---

## Level 7 (4)

1. `ActionSheet` → `Actions`, `Bars`, `Modal`, `Window`
2. `Dialog` → `Actions`, `Bars`, `Button`, `Icon`, `Image`, `Modal`, `Window`
3. `List` → `Icon`, `Input`, `ListGroup`, `ListItem`, `ListMenu`, `Window`
4. `TableFlex` → `Table`, `TableFlexHeaderItem`, `TableFlexItem`, `TableFlexRecord`

---

## Level 8 (4)

1. `InputFileItem` → `Button`, `CropArea`, `Dialog`, `Icon`, `Image`, `ImageCrop`, `Progress`, `Skeleton`, `Window`
2. `Menu` → `Bars`, `List`, `ListItem`, `Window`
3. `NavigationList` → `Icon`, `Input`, `List`, `ListGroup`, `NavigationItem`, `Window`
4. `NavigationRail` → `Icon`, `List`, `ListMenu`, `NavigationItem`, `NavigationRailItem`, `Window`

---

## Level 9 (3)

1. `MenuCountry` → `ListItem`, `Menu`, `Window`
2. `Pagination` → `Button`, `Icon`, `Menu`
3. `Select` → `Field`, `FieldCounter`, `FieldLabel`, `FieldMessage`, `Icon`, `ListItem`, `Menu`, `Progress`, `SelectValue`

---

## Level 10 (3)

1. `InputPhoneDialCode` → `Button`, `Icon`, `Menu`, `MenuCountry`, `Window`
2. `MenuButton` → `Button`, `Icon`, `Menu`, `Select`
3. `MenuLanguage` → `Menu`, `MenuCountry`

---

## Level 11 (2)

1. `InputPhone` → `Field`, `FieldCounter`, `FieldLabel`, `FieldMessage`, `Icon`, `InputPhoneDialCode`, `Mask`, `Progress`, `Window`
2. `MenuChip` → `Chip`, `Icon`, `Menu`, `MenuButton`, `Select`
