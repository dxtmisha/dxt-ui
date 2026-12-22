# Test Report: `D1InputCodeItem` (`InputCodeItem`)

## 1. Executive Summary

- **Компонент:** `D1InputCodeItem` (`packages/d1/src/components/Ui/InputCodeItem`) → конструктор `@dxtmisha/constructor` (`packages/constructor/src/constructors/InputCodeItem`)
- **URL стенда:** `http://localhost:3001/component-input-code-item?cb=3` (`packages/demo/src/pages/components/DemoInputCodeItemPage.vue`)
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Дата прогона:** 2026-12-22 (UTC+7; 22:27+07:00, полный регресс после удаления `maxLength: 1` и смены `paddingX` на `{sys.spacing.x}`)
- **Окружение:** Chromium (встроенный browser subagent), macOS, Light/Dark (`html.d1-dark`), LTR/RTL (`html[dir="rtl"]`), `1440×900` / `768×1024` / `375×812` / `320×568`.
- **Сводка (`14` сценариев):**
  - ✅ Passed: **14** (`TC-VIS-001`, `TC-VIS-002`, `TC-VIS-003`, `TC-INT-001`, `TC-INT-002`, `TC-INT-003`, `TC-INT-004`, `TC-INT-005`, `TC-BND-001`, `TC-RSP-001..003`, `TC-A11Y-001`, `TC-LOG-001`)
  - ⚠️ Warning / Partial: **0**
  - ❌ Failed: **0**

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR (`1440×900`) | ✅ | `S=32px`, `M=48px`, `L=64px`, `D=72px`, `paddingX` = `--d1-sys-spacing-x` (`4px`), все 7 состояний и все 24 палитры (`red`–`white`, `paletteOverlapCount=0`) отрисованы чисто. | ![TC-VIS-001](./screenshots/TC-VIS-001-desktop-light-ltr.png) ![TC-VIS-001-palettes](./screenshots/TC-VIS-001-palettes.png) |
| `TC-VIS-002` | Dark (`html.d1-dark`, `1440×900`) | ✅ | Placeholder, рамки `success`/`error`, disabled, hide-точки и 24 палитры читаемы; введённые символы `'1'` (`Small cell 1`), `'5'` (`•` в `Hidden cell 2`) и `'A'` (`Alphanumeric character 1`) светлые и контрастные. | ![TC-VIS-002](./screenshots/TC-VIS-002-desktop-dark-ltr.png) |
| `TC-VIS-003` | RTL (`html[dir="rtl"]`, `1440×900`) | ✅ | `Back →` справа (`x=1180.8`), ячейки зеркально отражены, текст по центру. | ![TC-VIS-003](./screenshots/TC-VIS-003-desktop-light-rtl.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Dynamic states (`Disable`, `Hide`, `Success`, `Error`, `Blur`, `Skeleton`) | ✅ | Все переключатели синхронны с JSON и DOM (`aria-invalid="true"` на Error, `•` и `.d1-inputCodeItem__sub` при вводе `'5'` в режиме `Hide`). | ![TC-INT-001](./screenshots/TC-INT-001-hide.png) |
| `TC-INT-002` | Sibling navigation (`move: true`) | ✅ | `1,2,3,4` → автопереход, `Numeric Code: 1234`, стрелки `ArrowLeft`/`ArrowRight`, `Backspace` на заполненной (`123`) и пустой ячейке, отклонение `'a'`, `Clear PIN`. **Перепроверка (`cb=2`):** после удаления `maxLength: 1` на всех `68` `<input>` `maxlength=null`; `insertText("5678")` на `ici-siblings` генерирует полное событие `paste(0, "5678")` без усечения до `"5"` и оставляет ячейку пустой. | ![TC-INT-002](./screenshots/TC-INT-002-siblings.png) ![TC-INT-002-insertText](./screenshots/TC-INT-002-insertText-5678.png) |
| `TC-INT-003` | Alphanumeric match, `move: false`, IME | ✅ | `A,1,z,9` → `A1z9`; `'#'` отклонён; `move: false` удерживает фокус; `Hex` принимает `'F'`, отклоняет `'G'`. **Real IME (Puppeteer + Chromium CDP `Input.imeSetComposition`):** `e→ê→ế` (один эмит `count=1`, `0` промежуточных), замена `ế→あ` (`count=2`), отмена `k→""` (восстановление `あ`), невалидный `'1'` отклонён, `'あいう'` не портит ячейку, `Backspace` во время композиции → `か` (`count=3`); на `D1InputCode`: `ic-alpha` `Z` → `Z1` (фокус `1`), `B9C8` → `B9C8`, `ic-basic` `'あ'` отклонён (`0` эмитов), `5678` → `5678`. | - |
| `TC-INT-004` | Expose API & Blocked disabled | ✅ | `set("7")`, `index=0`, `tabindex` (`-1`, `0`, `'0'`, `undefined`), `toFocus()`, `Backspace`, `reset()`. `Blocked disabled` — счётчик `0`. | - |
| `TC-INT-005` | Form & lifecycle | ✅ | Пустая отправка → ошибка (`aria-invalid="true"`); `2468` → `Submitted code: 2468`; `Reset Form`; `Unmount`/`Mount` `0 → 1`. | - |

### BND — Граничные случаи

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Placeholders, `inputMode`, omitted index, narrow `240px` | ✅ | Пустой/пробельный placeholder, все 6 `inputMode`, `aria-label=null` без `index`, узкая ячейка `214×48` (`'0'` и введённая `'8'`) без клиппинга и переполнения. | ![TC-BND-001](./screenshots/TC-BND-001-boundary.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Tablet `768×1024` | ✅ | `htmlW=768`, `bodyW=768`, `mainW=736`, `maxRight=752`, `overflowEstimatePx=0`. | - |
| `TC-RSP-002` | Mobile `375×812` | ✅ | `htmlW=375`, `bodyW=375`, `mainW=351`, `maxRight=363`, `overflowEstimatePx=0`. | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-375x812.png) |
| `TC-RSP-003` | Narrow mobile `320×568` | ✅ | `htmlW=320`, `bodyW=320`, `mainW=296`, `maxRight=308`, `overflowEstimatePx=0`. | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-320x568.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | ARIA, `tabindex`, keyboard `Tab` | ✅ | `Verification digit 1` (`1`-based), `Segment A`, `aria-invalid="true"`, `aria-disabled="true"`, roving `tabindex`, видимый `Tab`-переход. | - |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Console and network health | ✅ | `50` запросов, `0` `>= 400`, `0` ошибок в HUD. | - |

---

## 3. Engineering and UX Audit

1. **Исправлено (`FAIL-001`):** в [InputCodeItem/style.scss:41](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/style.scss#L41) добавлен `color: inherit;`, введённый текст в Dark Mode теперь контрастный (см. [InputCode/test-report.md](../InputCode/test-report.md)).
2. **Исправлено (`TC-INT-002`):** удалён `maxLength: 1` из [InputCodeItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/InputCodeItem.ts); `insertText("5678")` теперь передаёт полную строку через `paste(0, "5678")`.
