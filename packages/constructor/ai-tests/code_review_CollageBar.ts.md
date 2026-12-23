# Code Review: `CollageBar.ts`

- **Файл:** [CollageBar.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageBar/CollageBar.ts)
- **Дата:** 2026-12-23
- **Статус:** Завершено (после исправления `P1` — `0` нерешённых проблем)

## 1. Executive Summary & Quality Score

- **Оценка:** **85 / 100 → 100 / 100 (Grade A)**
- `CollageBar` — компактный и чистый оркестратор на базе `DesignLogicAbstract`, с корректной ленивой инициализацией `button`, `description`, `event`, `label` и безопасным `mergeProps` для `button` object prop.
- Найденный в браузере `P1`-дефект (потеря `index` fallback) исправлен и подтверждён в Chrome 160 (`{"type":"click","value":"bar-index-99"}`).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистый `DesignLogicAbstract`, ленивые `constructorItems`, DI через `CollageBarConstructors` |
| Dependencies & Usages | A | Корректные импорты `DescriptionInclude`, `EventClickInclude`, `LabelInclude`, `ButtonInclude` |
| Modernity vs Legacy | A | Строгий TS, `override readonly`, чистый `getObjectNoUndefined` |
| Component / Class / Hook Design | A | `index` корректно пробрасывается в `button` `extra` |
| Security | A | Нет `v-html`/DOM-мутаций; XSS-строки экранируются Vue |
| Accessibility & ARIA | A | Наследует поведение `Button` / `EventClickInclude` (`Enter`/`Space`, `isComposing`) |
| SSR & Isomorphism | A | Нет обращений к `window`/`document`; 2/2 SSR-теста зелёные |
| Memory Safety | A | Нет подписок/таймеров/слушателей |
| Bugs & Edge Cases | A | `value: 0` и `index` fallback работают корректно |
| Unit Tests | A | 12/12 unit-тестов зелёные (включая проверку `index`) |
| Project Rules | A | Двуязычный JSDoc/TSDoc, без `any`, без сокращений и алиасов |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **[CollageBar.ts:59-65](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageBar/CollageBar.ts#L59-L65)** — `P1` / Event contract: добавлен проброс `index: this.props.index` в `extra` для внутренней кнопки. Обновлён [CollageBar.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageBar/__tests__/CollageBar.unit.test.ts). Проверено `eslint`, `vitest` (`34/34`), `build` и Chrome 160 (`{"type":"click","value":"bar-index-99"}`).

```diff
           const extra = getObjectNoUndefined({
             icon: this.props.icon,
             detail: this.props.detail,
             value: this.props.value,
+            index: this.props.index,
             ...this.i('event').binds
           })
```

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Нерешённых замечаний нет.
