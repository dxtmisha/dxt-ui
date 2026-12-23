# Code Review: `InputPhoneMask.ts`

**Файл:** [InputPhoneMask.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPhone/InputPhoneMask.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **95 / 100 (`A`)** *(регресс 2026-12-23: оба ранее открытых `P1` устранены)*
- **Автофиксы:** не применялись в рамках регресса *(исправлены ранее)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Компактный класс конфигурации `Mask`. |
| Dependencies & Usages | A | Чистые зависимости `isArray`, `ConstrBind`. |
| Modernity vs Legacy | A | `computed`, константа `inputPhoneMaskSpecial`. |
| Component / Class / Hook Design | A | Порядок свойств соблюдён. |
| Security | A | Регулярные паттерны в `inputPhoneMaskSpecial` линейные, без ReDoS. |
| Accessibility & ARIA | A | `maskAttrs: { dir: 'ltr', ...this.props.maskAttrs }` + `Mask/style.scss` (`inline-grid`, `grid-area: 1 / 1`, `direction: ltr; unicode-bidi: isolate`): в RTL `96/96` масок `diffLeft=0`, `diffRight=0`, каретка совпадает субпиксельно. |
| SSR & Isomorphism | A | Нет обращений к DOM. |
| Memory Safety | A | Нет подписок/таймеров. |
| Bugs & Edge Cases | A | `modelValue` больше не пробрасывается в `MaskInclude.toBinds()`; `dir: 'ltr'` выставлен в `maskAttrs`. |
| Unit Tests | A | `InputPhoneMask.test.ts` (3/3) + live Puppeteer регресс LTR/RTL (`96/96` масок, `Align Left/Center/Right` на `460px` `diffL=0`/`diffR=0`). |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

Автоматические исправления не применялись (оба `P1` меняют поведение и пропсы, передаваемые в `Mask`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Открытых замечаний по `InputPhoneMask.ts` не осталось (оба прежних `P1` устранены):

- **`[RESOLVED 2026-12-23]` RTL направление маски (`InputPhoneMask.ts:92-95`):** добавлено `maskAttrs: { dir: 'ltr', ...this.props.maskAttrs }`, корневой `.d1-mask` в `Mask` не ставит HTML-атрибут `dir` (используется класс `d1-mask--dir--ltr` + `Mask/style.scss`). Подтверждено в Chromium (`96/96` масок `diffLeft=0, diffRight=0`).
- **`[RESOLVED 2026-12-23]` Перекрытие `value` через `modelValue` (`InputPhoneMask.ts:80-81`):** удалён `modelValue: this.props.modelValue`, чтобы `MaskInclude` использовал `this.value().item.value ?? this.data().valueDefault.value`.
