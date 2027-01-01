---
name: constructor-calendar-properties
description: Per-component properties.json setup for Calendar*, CalendarBoard*, DatePicker, TimePicker, InputDate, InputTime, Clock*. Use when configuring date pickers, calendars or event boards in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Calendar, Date and Time: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-calendar-date-and-time.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks. Never copy them by hand.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- A variable without default or fallback should get a value, otherwise its style has no effect.
- `CalendarBoardDay` and `CalendarBoardWeek` usually add `"link|timeline": "{?calendarBoardTimeline}"`: configure the time grid once in `CalendarBoardTimeline`.
- Selection, today and range states of one day are styled in `CalendarItem`, not in `Calendar`.

## 2. Components

### `InputDate`
Style `#input` and `#picker` wrappers only; the field and picker are configured in their own files.
- Elements: `#input` `#picker`
- Modifiers: `~range`

### `InputTime`
Style `#input` and `#picker` wrappers only.
- Elements: `#input` `#picker`

```json
{
  "main": "{d.inputTime}",
  "#picker": {"width": "{ref.spacing.80}", "max-width": "100%"}
}
```

### `DatePicker`
Style header elements, `#inputs`, `#actions`. `~inputMode` is set by code (class only).
- Elements: `#bars` `#header` `#headerInfo` `#headerTitle` `#headerValue` `#headerPlaceholder` `#headerSeparator` `#headerAction` `#body` `#calendar` `#inputs` `#input` `#actions`
- Modifiers: `~disabled`; `~readonly`; `~range`; `~inputMode` [class set by code]

```json
{
  "main": "{d.datePicker}",
  "#headerPlaceholder": {"color-opacity": "{sys.opacity.surface.medium}"}
}
```

### `TimePicker`
Style header and `#content`; `~orientation` places header beside or above the dial, `~inputMode` is set by code.
- Elements: `#bars` `#header` `#headerInfo` `#headerTitle` `#headerValue` `#headerPlaceholder` `#headerAction` `#content` `#selector` `#clockInput` `#period` `#dial` `#actions`
- Modifiers: `~disabled`; `~readonly`; `~inputMode` [class set by code]; `~orientation` (vertical, horizontal) default `vertical`

```json
{
  "main": "{d.timePicker}",
  "#headerPlaceholder": {"color-opacity": "{sys.opacity.surface.medium}"}
}
```

### `Calendar`
Style `#weekdays`, `#week`, `#item`; `~showOutsideDays` is on by default.
- Elements: `#weekdays` `#body` `#week` `#item`
- Modifiers: `~disabled`; `~readonly`; `~range`; `~showOutsideDays` on by default

```json
{
  "main": "{d.calendar}",
  "#weekdays": {"padding-bottom": "{sys.spacing.x}"}
}
```

### `CalendarSelect`
Style `#header`, `#title`, `#controls` and the month / year grid (`#periodGrid`, `#periodItem`).
- Elements: `#header` `#title` `#controls` `#body` `#period` `#periodGrid` `#periodItem`
- Modifiers: `~disabled`; `~readonly`; `~range`

```json
{
  "main": "{d.calendarSelect}",
  "#header": {"gap": "{sys.spacing.xs}", "padding-inline": "{sys.spacing.x}"}
}
```

### `CalendarMultiple`
Style `#months`, `#month`, `#monthTitle`; `~adaptive` and its `container` queries switch desktop and mobile (scrolling) layouts.
- Elements: `#header` `#controls` `#months` `#month` `#monthTitle` `#weekdays` `#scroll` `#body`
- Modifiers: `~disabled`; `~readonly`; `~range` on by default; `~adaptive` (desktop, mobileAlways)

```json
{
  "main": "{d.calendarMultiple}",
  "#header": {"gap": "{sys.spacing.xs}"}
}
```

### `CalendarBoard`
Style toolbar parts and `#body`; `~bordered` is on by default.
- Elements: `#toolbar` `#toolbarStart` `#toolbarCenter` `#toolbarEnd` `#title` `#titleMonth` `#titleYear` `#views` `#navigation` `#body`
- Modifiers: `~bordered` on by default; `~disabled`; `~readonly`

```json
{
  "main": "{d.calendarBoard}",
  "#toolbarStart": {"gap": "{sys.spacing.sm}"}
}
```

## 3. Subcomponents

### `ClockDial`
Set `padding` (dial inset), `valueWidth` (number size), `valueSection` (shift of values 13-24 on the 24-hour dial). Style arrows and `#arrowSelect`.
- Variables: `padding`, `valueWidth`, `valueSection`
- Elements: `#list` `#value` `#name` `#info` `#arrow` `#arrowHour` `#arrowMinute` `#arrowSecond` `#arrowSelect` `#point` `#dial` `#censor`
- Modifiers: `~disabled`; `~readonly`; `~type` (12, 24, minute, second) default `12`

```json
{
  "main": "{d.clockDial}",
  "padding": "{sys.spacing.xs}",
  "valueWidth": "{ref.spacing.10}",
  "valueSection": "{ref.spacing.2}"
}
```

### `ClockInput`
Style `#segment`, `#caption`, `#separator`.
- Elements: `#field` `#segment` `#caption` `#separator`
- Modifiers: `~disabled`; `~readonly`; `~mode` (input, button) default `input`
- A library usually adds: `~size`

```json
{
  "main": "{d.clockInput}",
  "#field": {"gap": "{sys.spacing.x}", "min-width": "0"}
}
```

### `ClockPeriod`
Set `borderWidth` (fallback 1px); style `#am`, `#pm`, `~selected`.
- Variables: `borderWidth` (fallback `1px`)
- Elements: `#item` `#am` `#pm`
- Modifiers: `~selected` [no prop]; `~readonly`; `~disabled`; `~orientation` (vertical, horizontal) default `vertical`

```json
{
  "main": "{d.clockPeriod}",
  "borderWidth": "{sys.spacing.outline}"
}
```

### `CalendarItem`
Set `daySize`, `dayRadius`, `borderWidth`; define the look of `~selected`, `~today`, `~inRange`, hover range and `~outside`.
- Variables: `daySize`, `dayRadius`, `borderWidth` (fallback `1px`)
- Elements: `#day` `#dayLabel` `#extra`
- Modifiers: `~selected`; `~today`; `~rangeStart`; `~rangeEnd`; `~inRange`; `~inHoverRange`; `~hoverStart`; `~hoverEnd`; `~outside`; `~hidden`; `~edgeStart`; `~edgeEnd`; `~focused`; `~disabled`; `~readonly`
- A library usually adds: `~size`

```json
{
  "main": "{d.calendarItem}",
  "daySize": "{ref.spacing.9}",
  "dayRadius": "{sys.rounded.full}",
  "borderWidth": "{sys.spacing.outline}"
}
```

### `CalendarWeekdays`
Style the weekday heading through `#item`.
- Elements: `#item`

### `CalendarBoardViews`
No own elements: style the view switcher through the root, `~disabled`, `~readonly`.
- Modifiers: `~disabled`; `~readonly`

### `CalendarBoardDay`, `CalendarBoardWeek`
Nothing of their own: inherit the timeline configuration (see the note above).

### `CalendarBoardTimeline`
Set the grid sizes: `hourHeight`, `gutterWidth`, `todaySize`, `laneHeight`, `laneGap`, `columnMinWidth`, `borderWidth`. Style header, column, `#nowLine` and `#nowDot`.
- Variables: `hourHeight` (fallback `56px`), `gutterWidth` (fallback `56px`), `borderWidth`, `todaySize` (fallback `28px`), `laneHeight` (fallback `22px`), `laneGap` (fallback `2px`), `columnMinWidth` (fallback `112px`)
- Elements: `#viewport` `#header` `#headerGutter` `#headerDays` `#headerDay` `#headerDayToday` `#headerDayWeekend` `#headerWeekday` `#headerNumber` `#headerNumberToday` `#allDay` `#allDayGutter` `#allDayLanes` `#allDayItem` `#scroll` `#body` `#gutter` `#gutterHour` `#columns` `#column` `#columnToday` `#columnWeekend` `#slot` `#eventsLayer` `#eventItem` `#nowLine` `#nowDot`
- Modifiers: `~bordered` on by default; `~disabled`; `~readonly`

```json
{
  "main": "{d.calendarBoardTimeline}",
  "hourHeight": "{sys.spacing.size.xl}",
  "gutterWidth": "{sys.spacing.size.2xl}",
  "borderWidth": "0",
  "todaySize": "{ref.spacing.8}",
  "laneHeight": "{sys.spacing.size.sm}",
  "laneGap": "{ref.spacing.2px}",
  "columnMinWidth": "{ref.spacing.28}"
}
```

### `CalendarBoardMonth`
Set cell sizes (`cellMinHeight`, `compactCellHeight`, `headerHeight`, `todaySize`, `laneHeight`, `laneGap`); style cells, `#popover` and `#agenda`.
- Variables: `borderWidth`, `cellMinHeight` (fallback `112px`), `compactCellHeight` (fallback `56px`), `headerHeight` (fallback `34px`), `todaySize` (fallback `26px`), `laneHeight` (fallback `22px`), `laneGap` (fallback `2px`)
- Elements: `#weekdays` `#grid` `#week` `#cells` `#cell` `#cellSelected` `#cellOutside` `#cellWeekend` `#cellHeader` `#cellNumber` `#cellNumberToday` `#cellExtra` `#cellDots` `#cellDot` `#lanes` `#laneItem` `#moreRow` `#moreCell` `#moreButton` `#popover` `#popoverHeader` `#popoverList` `#popoverEmpty` `#agenda` `#agendaHeader` `#agendaList` `#agendaEmpty`
- Modifiers: `~bordered` on by default; `~disabled`; `~readonly`

```json
{
  "main": "{d.calendarBoardMonth}",
  "borderWidth": "0",
  "cellMinHeight": "{ref.spacing.28}",
  "compactCellHeight": "{ref.spacing.14}",
  "headerHeight": "{sys.spacing.size.md}",
  "todaySize": "{ref.spacing.8}",
  "laneHeight": "{sys.spacing.size.sm}",
  "laneGap": "{ref.spacing.2px}"
}
```

### `CalendarBoardYear`
Style `#month`, `#monthTitle`, `#dot`, `#dotSelected`.
- Elements: `#grid` `#month` `#monthHeader` `#monthTitle` `#calendar` `#dots` `#dot` `#dotSelected`
- Modifiers: `~disabled`; `~readonly`

```json
{
  "main": "{d.calendarBoardYear}",
  "#grid": {"gap": "{sys.spacing.md}"}
}
```

### `CalendarEvent`
Style `~card`, `~compact`, `~allDay`, `~continuedStart`, `~continuedEnd` and `#dot`.
- Elements: `#icon` `#dot` `#time` `#label` `#description`
- Modifiers: `~allDay`; `~card`; `~continuedStart`; `~continuedEnd`; `~compact`; `~selected`; `~disabled`; `~readonly`

```json
{
  "main": "{d.calendarEvent}",
  "link|font": "{font.labelMedium}"
}
```
