# Code Review: `CollageDesign.tsx`

- **Файл:** [CollageDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Collage/CollageDesign.tsx)
- **Дата:** 2026-12-23
- **Статус:** Завершено (`P2`/`P3` исправлены — **100 / 100, Grade A**)

## 1. Executive Summary & Quality Score

- **Оценка:** **99 / 100 → 100 / 100 (Grade A)**
- Чистый `DesignConstructorAbstract`: декомпозирован на `renderBody`, `renderItem`, `renderList`; `mergeProps` корректно композирует `onClick` без перезаписи; `getObjectNoUndefined` предотвращает затирание общих атрибутов значениями `undefined`; `key` сохраняет числовой `0` и дедуплицируется при совпадении `item.value`; корневой элемент помечен `data-collage="true"` для корректного скоупинга `CollageElement.getItems()`. Все `4/4` тестов в `CollageDesign.test.ts` зелёные.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Arrow-методы `renderBody`, `renderItem`, `renderList` |
| Dependencies & Usages | A | Явный `import type` для всех типов |
| Modernity vs Legacy | A | Строгий TS, generics |
| Component / Class / Hook Design | A | Ленивый `expose` (`getValue`, `getDetail`, `update`) |
| Security | A | Безопасный VNode-рендер |
| Accessibility & ARIA | A | Корректная передача `getBindsItem(item, key)` на `CollageItem` |
| SSR & Isomorphism | A | 9/9 SSR-тестов зелёные |
| Memory Safety | A | Нет подписок и таймеров |
| Bugs & Edge Cases | A | Числовой `value: 0` сохранён, дубликаты `item.value` получают уникальные `key` |
| Unit Tests | A | 4/4 тестов зелёные |
| Project Rules | A | `// :classes [!]` сохранён, двуязычный JSDoc/TSDoc |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **[CollageDesign.tsx:96-146](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Collage/CollageDesign.tsx#L96-L146)** — `P3`: добавлена дедупликация VNode `key` через `seenKeys` в `renderList()` и опциональный параметр `itemKey` в `renderItem()`.
- **[CollageDesign.tsx:203-210](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Collage/CollageDesign.tsx#L203-L210)** — `P2`: добавлен атрибут `data-collage="true"` на корневой `div` для скоупинга `CollageElement.getItems()`.
- Обновлён [CollageDesign.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Collage/__tests__/CollageDesign.test.ts). Проверено `eslint`, `vue-tsc --noEmit`, `vitest` (`4/4`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Нерешённых замечаний нет.
