# Код-ревью файла: `InputDesignAbstract.tsx` (`packages/constructor/src/constructors/Input/InputDesignAbstract.tsx`)

## 1. Executive Summary & Quality Score

- **Оценка:** **100 / 100 (A)** (полная регрессия, `2026-12-22`)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`, `0` `P2`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Общий абстрактный рендерер для `InputDesign` и `InputSocialDesign`, экспортируется из `Input/index.ts` |
| Dependencies & Usages | A | Чистые границы с `Field` и `Input`; используется в `InputDesign` и `InputSocialDesign` |
| Modernity vs Legacy | A | Использует `mergeProps`, корректный `ref: this.element`, arrow properties для `renderInput` и `renderMask` |
| Component / Class / Hook Design | A | Порядок методов соблюдён (`renderInput`, `renderMask`, `protected getFieldExtra`, `protected initRender`, `protected initStyles`) |
| Security | A | Безопасный VNode-рендеринг без `innerHTML` / `v-html` |
| Accessibility & ARIA | A | Корректно пробрасывает `input.binds` (`id`, `data-input`, `aria-invalid`, `aria-describedby`, `disabled`, `readonly`) и `validationMessage` |
| SSR & Isomorphism | A | Проверено через `Input.ssr.test.ts` (`4/4`) и `InputSocial.ssr.test.ts` (`1/1`) |
| Memory Safety | A | Нет собственных подписок и ресурсов |
| Bugs & Edge Cases | A | Передача `input.binds` (включая `d1-field__body__input`) в `renderMask` сохраняет `text-align: left` и привязку каретки `.d1-mask--end`; просвечивание нативного текста устранено в `Mask/style.scss:31` (`color: transparent !important;`) |
| Unit Tests | A | Покрыто `InputDesign.test.ts` (`3/3`), `Input.test.ts` (`11/11`), `InputSocialDesign.test.ts` (`1/1`) |
| Project Rules | A | Двуязычный JSDoc, без `any`, без сокращений и алиасов |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

Автоматические исправления не потребовались (код изначально чист; временный вариант с удалением `class` из `input.binds` откатён по запросу разработчика из-за смещения каретки на `.d1-mask--end` и заменён на `color: transparent !important;` в `packages/constructor/src/constructors/Mask/style.scss:31`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **Заметка (архитектурное решение):** `renderMask` намеренно оставляет `class` из `input.binds` в `inputAttrs`, чтобы `<input class="d1-mask__input">` сохранял `text-align: left` от `.d1-field__body__input` синхронно с `.d1-mask__character`. Прозрачность текста принудительно зафиксирована в [Mask/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/style.scss#L28-L32).
