---
name: ui-calendar-date-and-time
description: Dates and time (`Calendar*`, `CalendarBoard*`, `DatePicker`, `TimePicker`, `InputDate`, `InputTime`, `Clock*`). Use when picking dates or time, building date ranges, schedules or event calendars.
---

# Calendar, Date and Time

Behaviour details — `@dxtmisha/constructor:constructor-calendar-mechanics.md`.

## 1. Ready Components

| Constructor | Purpose |
| :--- | :--- |
| `InputDate` | Date or range field with a picker window |
| `InputTime` | Time field with a picker window |
| `DatePicker` | Calendar with header, text inputs, OK / Cancel |
| `TimePicker` | Clock dial or inputs with OK / Cancel |
| `Calendar` | One month grid |
| `CalendarSelect` | Month grid with navigation and month / year choice |
| `CalendarMultiple` | Several months side by side or scrolling |
| `CalendarBoard` | Event calendar: toolbar plus day, week, month, year views |

## 2. Subcomponents — Low Priority

**Use ready components first.** A subcomponent is a part of a ready component and has **low priority**: take it only when the props and slots of the ready component cannot do the job.

| Subcomponent | Part of | Purpose |
| :--- | :--- | :--- |
| `ClockDial` | `TimePicker` | Round dial |
| `ClockInput` | `TimePicker` | Hours, minutes, seconds segments |
| `ClockPeriod` | `TimePicker`, `ClockInput` | AM / PM switch |
| `CalendarItem` | `Calendar` | One day cell |
| `CalendarWeekdays` | `Calendar`, `CalendarMultiple`, `CalendarBoardMonth` | Weekday headings |
| `CalendarBoardViews` | `CalendarBoard` | View switcher |
| `CalendarBoardDay`, `CalendarBoardWeek` | `CalendarBoard` | Time grid for 1 or 7 days |
| `CalendarBoardTimeline` | `CalendarBoardDay`, `CalendarBoardWeek` | Time grid for any number of days |
| `CalendarBoardMonth`, `CalendarBoardYear` | `CalendarBoard` | Month and year views |
| `CalendarEvent` | Board views | One event chip or card |

## 3. Choosing

- In a form: `InputDate` / `InputTime`.
- Always visible choice: `CalendarSelect`; long ranges (travel): `CalendarMultiple`.
- Events and schedules: `CalendarBoard`.
