# Код-ревью: `MaskInclude` (`packages/constructor/src/constructors/Mask/MaskInclude.ts`)

## 1. Executive Summary & Quality Score

- **Оценка:** **100 / 100 (A)** (регрессионная проверка после добавления проброса `fullOnly`)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Корректное наследование `ComponentIncludeAbstract`, автоактивация через `MASK_AUTO_TYPES` |
| Dependencies & Usages | A | `/* #__PURE__ */ new Set<string>(...)` — tree-shakeable |
| Modernity vs Legacy | A | Проброс `fullOnly` и `language` в `toBinds()`, `mergeProps` + `getObjectNoUndefined` |
| Component / Class / Hook Design | A | Реактивное `computed` свойство `active`, `watch` строго в `onMounted` |
| Security | A | Нет инъекций или небезопасного рендеринга |
| Accessibility & ARIA | N/A | Делегируется в `Mask` |
| SSR & Isomorphism | A | Нет DOM-глобалов |
| Memory Safety | A | `stopWatch()` + `registerWatch(...)` в `onMounted` |
| Bugs & Edge Cases | A | `modelValue ?? value` сохраняет `''`, `0` и `'0'`; `undefined` не перезаписывает `mask.fullOnly` и `maskAttrs.fullOnly` |
| Unit Tests | A | `MaskInclude.test.ts` расширен проверкой `fullOnly` (`68/68` файлов, `728/728` тестов зелёные) |
| Project Rules | A | Двуязычный JSDoc, строгие типы, без сокращений и алиасов |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

### Fix 1 — `MaskInclude.ts:154` и `basicTypes.ts:105-106` (`P2`, API completeness)
- Добавлено поле `fullOnly?: boolean` в `MaskPropsInclude` и проброс `fullOnly: props.fullOnly` внутри `getObjectNoUndefined(...)` в `MaskInclude.toBinds()`.
- **Верификация:** `MaskInclude.test.ts` (`68/68` файлов, `728/728` тестов) и `eslint` пройдены с `0` ошибок.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Замечаний нет.
