# Код-ревью: `NavigationItem.ts`

- **Файл:** [`packages/constructor/src/constructors/NavigationItem/NavigationItem.ts`](../../src/constructors/NavigationItem/NavigationItem.ts)
- **Роль:** Логический конструктор элемента навигации (наследует [`ListItem`](../ListItem/ListItem.ts))
- **Статус гейта:** **Fast Track (`Grade A`)** — собственная обёртка чиста, все выявленные `P1` дефекты наследуемого [`ListItem.ts`](../ListItem/ListItem.ts) устранены

---

## 1. Итоговое резюме и оценка качества

- **Оценка:** **78 / 100 (`C`, до исправлений) → `99 / 100` (`A`, после исправлений)**
- **Применённые автофиксы и согласованные исправления:** исправлен наследуемый [`ListItem.ts`](../ListItem/ListItem.ts), обновлены [`ListItem.unit.test.ts`](../ListItem/__tests__/ListItem.unit.test.ts), [`NavigationItem.unit.test.ts`](../../src/constructors/NavigationItem/__tests__/NavigationItem.unit.test.ts), [`NavigationItem.test.ts`](../../src/constructors/NavigationItem/__tests__/NavigationItem.test.ts) и [`EnabledInclude.test.ts`](../../src/classes/__tests__/EnabledInclude.test.ts); добавлены проверки `menuitem` и `disabled`/`readonly` ссылок в [`wikiDescriptionsNavigationItem.ts`](../../../wiki/src/media/descriptions/wikiDescriptionsNavigationItem.ts#L533) с пересборкой `@dxtmisha/wiki` и регенерацией [`D1NavigationItem.stories.ts`](../../../d1/src/components/Ui/NavigationItem/D1NavigationItem.stories.ts).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Собственная реализация (`48` строк) строго делегирует логику базовому классу `ListItem`, передавая `props`, `element`, `naming`, `components`, `slots`, `emits`, `constructors?: Partial<ListItemConstructors>` без дублирования |
| Dependencies & Usages | A | Импорты отсортированы; модифицированные зависимости `EnabledInclude.ts` (`706c152ee`) и `EventClickInclude.ts` (`8ed4a032f` / `5d7e44f35`) проверены и покрыты тестами; циклических зависимостей нет |
| Modernity vs Legacy | A | Строгая типизация, `Readonly<NavigationItemProps>`, `Partial<ListItemConstructors>`, отсутствие устаревших адаптеров |
| Component / Class / Hook Design | A | `get aria()`, `get binds()` и `protected getRole()` в [`ListItem.ts`](../ListItem/ListItem.ts#L221-L371) унифицированы с `Button.ts` и `Cell.ts` |
| Security | A | Неактивные ссылки (`disabled` / `readonly` / `loading`) больше не экспонируют `href`/`to` в DOM, предотвращая переход средней кнопкой мыши и через контекстное меню |
| Accessibility & ARIA | A | `role="menuitem"` больше не получает `aria-selected`; неактивные ссылки получают `role="link"` (через `getRole()`) и `aria-disabled="true"` |
| SSR & Isomorphism | A | Проходит в Node без DOM-глобалов (`NavigationItem.ssr.test.ts`), не вызывает `window`/`document` при инициализации |
| Memory Safety | A | Собственных таймеров, слушателей и подписок не создаёт; ленивые инстансы управляются `DesignLogicAbstract` |
| Bugs & Edge Cases | A | Проверена согласованность `disabled`, `readonly`, `loading` (`{ visible: false }` не блокирует ввод), `href`/`to` и всех ролей WAI-ARIA |
| Unit Tests | A | Прогон Vitest (`92/92` файлов, `471/471` тестов, включая `ListItem`, `NavigationItem`, `EnabledInclude`, `EventClickInclude` и зависимые меню/списки), Storybook `D1NavigationItem.stories.ts` (`11/11`), `tsc`, `vue-tsc`, `eslint` — `0` ошибок |
| Project Rules | A | Двуязычный JSDoc EN/RU на классе, конструкторе и `getRole()`, порядок параметров соблюдён, `any` отсутствует |

---

## 2. Применённые исправления (`P1`–`P3`)

1. **[`ListItem.ts:221-250, 354-371`](../../src/constructors/ListItem/ListItem.ts#L221-L250) (`P1`, Accessibility / WAI-ARIA):**
   - Удалена ветка `case 'menuitem':` из `switch (this.props.role)` в `get aria()`, чтобы исключить запрещённый WAI-ARIA 1.2 атрибут `aria-selected` на `role="menuitem"` (подтверждено `0` нарушениями `aria-allowed-attr` в `axe-core` и обновлением play-проверки в [`wikiDescriptionsNavigationItem.ts:533`](../../../wiki/src/media/descriptions/wikiDescriptionsNavigationItem.ts#L533)).
   - Вынесен метод `protected getRole(): string | undefined`: при отсутствии явного `role`, когда `tag === 'a'`, задан `to` или `href` и `!this.i('enabled').isEnabled`, выставляется `role="link"`, что необходимо для валидности `aria-disabled="true"` после удаления `href`.
   - Заменён `AriaStaticInclude.disabled(Boolean(this.props.disabled))` на `AriaStaticInclude.disabled(!this.i('enabled').isEnabled)`, чтобы `readonly` и блокирующий `loading` корректно выставляли `aria-disabled="true"`.

```diff
--- a/packages/constructor/src/constructors/ListItem/ListItem.ts
+++ b/packages/constructor/src/constructors/ListItem/ListItem.ts
@@ -221,15 +221,15 @@ export class ListItem extends DesignLogicAbstract<
   get aria(): AriaList {
     const aria: AriaList = {
       tabindex: this.props.tabindex,
-      ...AriaStaticInclude.role(this.props.role),
-      ...AriaStaticInclude.disabled(Boolean(this.props.disabled))
+      ...AriaStaticInclude.role(this.getRole()),
+      ...AriaStaticInclude.disabled(!this.i('enabled').isEnabled)
     }
...
     switch (this.props.role) {
       case 'menuitemradio':
       case 'menuitemcheckbox':
         return {
           ...aria,
           ...AriaStaticInclude.checked(Boolean(this.props.selected))
         }
-      case 'menuitem':
       case 'option':
         return {
           ...aria,
           ...AriaStaticInclude.selected(Boolean(this.props.selected))
         }
     }
```

2. **[`ListItem.ts:258-272`](../../src/constructors/ListItem/ListItem.ts#L258-L272) (`P1`, Navigation Safety):**
   - При `!this.i('enabled').isEnabled` (`disabled`, `readonly`, блокирующий `loading`) `get binds()` оставляет только `{ onClick: event.onClick, onKeydown: event.onKeydown }`, убирая `href`/`to` из атрибутов DOM.
3. **Unit- и компонентные тесты (`EnabledInclude.test.ts`, `ListItem.unit.test.ts`, `NavigationItem.unit.test.ts`, `NavigationItem.test.ts`):**
   - Обновлены утверждения для `role="menuitem"` (отсутствие `aria-selected`), добавлены проверки удаления `href` + `role="link"` + `aria-disabled="true"` для `disabled`/`readonly` ссылок и работы `loading: { visible: false }`.

---

## 3. Подробные находки и остаточные замечания (`P0`–`P3`)

- Нерешённых находок уровня `P0`, `P1` и `P2` нет (`0`).

### `P3-1`: Согласование `element: Ref<HTMLElement | undefined>` с `NavigationItemExpose`

- `NavigationItem.ts:32` принимает `Ref<HTMLElement | undefined>`, тогда как `NavigationItemExpose` наследует `ConstrExpose<HTMLDivElement, object>` из `ListItem/types.ts:42` при `defaultsNavigationItem.tag = 'a'`. Оставлено как `P3`, так как полностью соответствует конвенции `Button`/`Cell`/`ListItem` и не влияет на runtime или типизацию в приложениях.
