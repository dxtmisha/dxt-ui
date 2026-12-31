---
name: constructor-calendar-mechanics
description: Calendar and time mechanics — value formats, ranges, disabled dates, keyboard, picker draft and confirm, input windows, event board, SSR. Use when building on these constructors or debugging dates. For the catalog use `ui-calendar-date-and-time.md`.
---

# Calendar, Date and Time Mechanics (`@dxtmisha/constructor`)

Prop lists, events, slots and expose are in `ai-types.md`.

## 1. Values

| What | Format |
| :--- | :--- |
| date | ISO string `YYYY-MM-DD` (input also takes `Date` or a number) |
| range | `[start, end]` with `range`; `[start]` while the end is not chosen; reversed pairs are sorted |
| time | `HH:mm`, or `HH:mm:ss` with `showSeconds` |

- Date limits: `min`, `max`, `disabledDates` (a list or `(date) => boolean`). **A range may span disabled days**: only its ends are checked.
- Time limits: `min` greater than `max` means a window over midnight; minutes off `minuteStep` are not allowed.

## 2. Month Grid

`Calendar` is one month built from `CalendarItem` cells and `CalendarWeekdays`.

- Keyboard: arrows move by day and week, `Home` / `End` within the week, `PageUp` / `PageDown` by month (`Shift` — by year), `Escape` drops the range preview.
- A pick emits `select`, `input` and `change` together, also for the first end of a range.
- `viewDate` sets the shown month, otherwise the selected date or today.
- `fixedWeeks` keeps the height stable; slots `weekday`, `day`, `dayExtra` (prices, dots).
- `CalendarSelect` adds navigation and the month / year choice (`viewMode`).
- `CalendarMultiple` shows several months. The server renders `ssrLayout` (`desktop` by default).

## 3. Pickers: Draft and Confirm

`DatePicker` (built on `CalendarSelect`, or `CalendarMultiple` for a range) and `TimePicker` keep a **draft**:

| Action | Result |
| :--- | :--- |
| pick or type | draft changes, `input` |
| `confirm` | model updates, `change`, `confirm`; blocked while the draft is invalid |
| `cancel` | draft returns to the model, `cancel` |
| `clear()` | clears the draft only — confirm to apply |
| `setValue()` | sets the model at once |

- `autoConfirm` confirms once the pick is complete (calendar or dial, not typing).
- `inputMode` switches to text entry, `allowInput: false` forbids it (`modeChange`).
- `TimePicker` goes hour → minute → second after each dial pick. It is composed of `ClockDial`, `ClockInput` (typed segments) and `ClockPeriod` (AM / PM).

## 4. `InputDate` / `InputTime`

A field plus a window that does not close by inner clicks. `confirm` closes it unless `closeOnConfirm` is `false`, `cancel` closes it. `disabled` and `readonly` do not open it. Field props and validation work as in other inputs.

## 5. Event Board

```ts
const events = [{ id: 1, title: 'Call', start: '2026-05-04 10:00', end: '2026-05-04 11:00' }]
```

- Without a time the event is all-day; without `end` it gets a default length; swapped `start` / `end` are reordered.
- `CalendarBoard` = toolbar, `CalendarBoardViews` and the views: `CalendarBoardDay` and `CalendarBoardWeek` (time grids on `CalendarBoardTimeline`), `CalendarBoardMonth`, `CalendarBoardYear`. `CalendarEvent` draws one event.
- `views` or the `show*` flags limit the views; `v-model:view`, `v-model:viewDate`.
- Clicking a month in the year view opens the month view.
- **The board does not edit events**: handle `eventClick`, `dayClick`, `slotClick`, `moreClick` and update the list.
- **SSR**: pass `viewDate` or `today`, otherwise the server renders January 2000.
