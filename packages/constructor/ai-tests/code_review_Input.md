# Код-ревью сущности: `Input` (`packages/constructor/src/constructors/Input`)

## 1. Executive Summary & Quality Score

- **Оценка сущности:** **100 / 100 (A)** (полная регрессия, `2026-12-22`)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`, `0` `P2`)

| Файл | Оценка | Примечание |
| --- | --- | --- |
| [InputPassword.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/InputPassword.ts) | 100 / 100 (A) | Переключатель видимости пароля и `ariaLabel` |
| [InputDesignAbstract.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/InputDesignAbstract.tsx) | 100 / 100 (A) | Общий рендерер для `InputDesign` и `InputSocialDesign` |
| [InputDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/InputDesign.tsx) | 100 / 100 (A) | `import type`, `initClasses`, `initExpose` |
| [Input.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/Input.ts) | 100 / 100 (A) | 18 ленивых зависимостей, `toMaskValue()`, DI |

| Категория сущности | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Декомпозиция `Input` / `InputDesignAbstract` / `InputDesign` / `InputPassword`; `InputSocialDesign` переиспользует `InputDesignAbstract` через `'../Input'` |
| Dependencies & Usages | A | Незакоммиченные правки зависимостей `Mask` (`Mask.ts`, `MaskData.ts`, `MaskEmit.ts`, `MaskEvent.ts`, `MaskInclude.ts`, `basicTypes.ts`, `style.scss`) полностью совместимы: `fullOnly` наследуется и пробрасывается через `...this.props` → `MaskInclude.toBinds()` |
| Modernity vs Legacy | A | `mergeProps`, `DesignLogicAbstract`, единый `toFocus(): void`, `import type` |
| Component / Class / Hook Design | A | Вспомогательные файлы `props.ts`, `types.ts`, `basicTypes.ts`, `index.ts`, `properties.json`, `style.scss` и обёртка `D1Input.vue` полностью согласованы |
| Security | A | Нет `v-html`/XSS/prototype pollution/ReDoS |
| Accessibility & ARIA | A | Корректные `label`/`for`, `aria-invalid`, `aria-describedby`, локализованные `textShow`/`textHide` и `textEntriesMatch` |
| SSR & Isomorphism | A | Проверено `Input.ssr.test.ts` (`4/4`), `InputSearch.ssr.test.ts` (`3/3`), `InputSocial.ssr.test.ts` (`1/1`) |
| Memory Safety | A | Управляемая очистка через `DesignLifecycleAbstract` и `effectScope` |
| Bugs & Edge Cases | A | Просвечивание нативного текста в маскированных `Input` устранено через `color: transparent !important;` в [Mask/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/style.scss#L28-L32) с сохранением `text-align: left` и каретки |
| Unit Tests | A | `Input`, `InputSearch`, `InputSocial`: **`14/14` файлов, `91/91` тестов зелёные** |
| Project Rules | A | `eslint` (`0` ошибок/предупреждений), `vue-tsc -b packages/constructor packages/d1` (`0` ошибок), двуязычный JSDoc, системные метки не затронуты |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

Автоматические исправления не потребовались (код сущности `Input` изначально чист). В связанной зависимости [Mask/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/style.scss#L28-L32) ранее применена и подтверждена правка `color: transparent !important;`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **Заметки `P3` (без изменений):**
  1. [Input.ts:145](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/Input.ts#L145) — `maxlength: this.props.maxlength ?? this.props.max` (намеренное поведение из `fd8510f97`).
  2. [Input.ts:240](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/Input.ts#L240) — `isZeroTrue = true` удерживает `d1-field--isValue` на `'0'` и частичных масках (`-0.00`, `+7 (999`), защищая плавающий `label` от наложения на текст.
  3. [InputDesignAbstract.tsx:64-80](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/InputDesignAbstract.tsx#L64-L80) — сохранение `class` из `input.binds` на внутреннем `<input class="d1-mask__input">` требуется для выравнивания каретки `.d1-mask--end` (`text-align: left` от `.d1-field__body__input`), а нативный цвет перекрывается `color: transparent !important;` в `Mask/style.scss:31`.
