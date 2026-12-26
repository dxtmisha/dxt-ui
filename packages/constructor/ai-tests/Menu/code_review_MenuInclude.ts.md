# Code Review: `MenuInclude.ts`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A** (`92 -> 98 / 100`)
- **Статус**: Все замечания P2 исправлены; контракт `loading(): boolean` в `MENU_EXPOSE_ITEMS` согласован с `MenuExpose`.
- **Область**: `packages/constructor/src/constructors/Menu/MenuInclude.ts` (в связке с `MENU_EXPOSE_ITEMS` в `basicTypes.ts`).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 98/100 | Чистый наследник `ComponentIncludeAbstract`, контракты вынесены в `basicTypes.ts`. |
| Dependencies & Usages | 98/100 | Сохранены дефолтные дженерики `Props extends MenuPropsInclude`, `PropsExtra extends MenuProps` для совместимости с `MenuCountry` и `MenuLanguage`. |
| Modernity vs Legacy | 98/100 | Используется Vue `mergeProps(...)`, нет устаревших хелперов. |
| Component / Class / Hook Design | 98/100 | Убран избыточный 5-й аргумент дженерика `Partial<ConstrBind<MenuProps>>`, теперь совпадает с `PropsExtra`. |
| Security | N/A | Не обрабатывает пользовательский HTML/URL. |
| Accessibility & ARIA | 96/100 | Пробрасывает `disableFocusReturn` и `disabled` без затирания `menuAttrs`. |
| SSR & Isomorphism | 100/100 | Полностью изоморфен. |
| Memory Safety | 100/100 | Нет ручных подписок или таймеров. |
| Bugs & Edge Cases | 98/100 | `disabled`/`disableFocusReturn` проверяются на `!== undefined`; `expose.loading()` возвращает `boolean` (`false` до монтирования) благодаря фиксу в `basicTypes.ts`. |
| Unit Tests | 97/100 | `MenuInclude.test.ts` проверяет сохранение `menuAttrs`, falsy `false`, рендер слотов и булевый возврат `expose.loading()`. |
| Project Rules | 98/100 | Ноль `any`, явные возвращаемые типы, двуязычный TSDoc. |

## 2. Applied Immediate Fixes

### Фикс 1: `packages/constructor/src/constructors/Menu/MenuInclude.ts:24-29` — P2 (Strict Generics)
- **Причина**: 5-й параметр дженерика `ComponentIncludeAbstract` был жёстко зафиксирован как `Partial<ConstrBind<MenuProps>>`, хотя `toBinds()` возвращает `Partial<ConstrBind<PropsExtra>>`, что сужало контракт для подклассов с расширенным `PropsExtra`.
- **Изменение**:
```diff
 > extends ComponentIncludeAbstract<
     Props,
     PropsExtra,
     MenuExposeInclude,
-    MenuSlots,
-    Partial<ConstrBind<MenuProps>>
+    MenuSlots
   > {
```
- **Результат тестов**: `MenuInclude.test.ts` (2/2) и тесты наследников `MenuCountryInclude.test.ts` (3/3), `MenuLanguageInclude.test.ts` (4/4) — зелёные.

### Фикс 2 (в смежном `basicTypes.ts:50`): `MENU_EXPOSE_ITEMS` — P2 (Contract Alignment)
- **Причина**: Запись `{ name: 'loading' }` не указывала `type: 'boolean'`, из-за чего до монтирования компонента `include.expose.loading()` возвращал `undefined` вместо `false`, нарушая контракт `MenuExpose.loading(): boolean`.
- **Изменение**:
```diff
-  { name: 'loading' },
+  { name: 'loading', type: 'boolean' },
```
- **Результат тестов**: `expect(expose.loading()).toBe(false)` в `MenuInclude.test.ts` — passed.

## 3. Detailed Findings & Bugs

1. ✅ **P2 — Избыточный 5-й дженерик `Partial<ConstrBind<MenuProps>>` (`MenuInclude.ts:28`)**:
   - *Статус*: Исправлено удалением избыточного аргумента (используется значение по умолчанию `Partial<ConstrBind<PropsExtra>>`).
2. ✅ **P2 — `expose.loading()` возвращал `undefined` до монтирования (`basicTypes.ts:50`)**:
   - *Статус*: Исправлено добавлением `type: 'boolean'`.
