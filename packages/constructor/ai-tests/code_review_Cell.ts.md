# Код-ревью: Cell.ts

## 1. Итог и оценка

Оценка `C` (`70`), после исправления `C` (`79`): открыт один `P1`.

| Категория | Оценка |
|---|---|
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | B |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | C |
| Unit Tests | B |
| Project Rules | A |

## 2. Исправлено сразу

`src/constructors/Cell/Cell.ts`, `P1`, доступность: кликабельная ячейка в `disabled`, `readonly` и `loading` объявлялась как рабочая кнопка.

```diff
- return AriaStaticInclude.role(this.role)
+ return {
+   ...AriaStaticInclude.role(this.role),
+   ...AriaStaticInclude.disabled(this.isAriaDisabled())
+ }
```

Тест: `__tests__/Cell.aria.test.ts`. Полный набор `constructor` + `d1`: `7228/7228`.

## 3. Замечания

- **[P1, открыто, меняет логику — ждёт решения]** Ячейка с `to` без `dynamic` перезагружает страницу целиком вместо перехода через роутер.
  - Трасса: `<D1Cell :to="{ name: 'home' }"/>` → клик → `EventClickInclude.onClick` → `toRouter()` → `EnabledInclude.isEnabled` = `false`, потому что `isDynamic` = `false` → `preventDefault` не вызывается → браузер открывает `href`.
  - Проверено в браузере: без `dynamic` документ заменяется, с `dynamic` остаётся тем же.
  - Следствие той же причины: `to` вместе с `readonly` или `loading` всё равно открывает ссылку (с перезагрузкой).
  - Вариант исправления: считать ссылку (`to`/`href`) интерактивной в `EnabledInclude.isDynamic`, а в `readonly`/`loading` отменять переход.
- **[P2, по коду, в браузере не проверено]** `Enter`/`Space` на вложенном элементе с `role="button"` (например `Chip` в слоте `trailing` у `dynamic`-ячейки) всплывает и запускает действие ячейки: `CONTROL_SELECTOR` в `EventClickInclude` знает только нативные элементы. Расширять селектор вслепую нельзя: на всплытие может опираться `data-event-type`.
- **[P3]** `tag="button"` не получает `type="button"` и внутри формы отправляет её.
- **[P3]** `selected` никак не передаётся вспомогательным технологиям (нет `aria-selected` у `role="option"`).
- **[P3]** В `forced-colors` выбранная ячейка не отличается от обычной.
- **[P3]** `dynamic` + `loading`: курсор остаётся `pointer`, а в `disabled` и `readonly` — `default`.

## 4. Повторная проверка: все замечания исправлены

- `P1`: ссылка (`to`/`href`) активна и без `dynamic`; переход идёт через роутер без перезагрузки. В `readonly` и `loading` ссылка не открывается.
- `P2`: вложенный элемент с `role="button"`/`link`/`checkbox`/`radio`/`switch` без `data-event-type` обрабатывает `Enter`/`Space` сам.
- `P3`: `tag="button"` получает `type="button"` (атрибут можно переопределить).
- `P3`: `selected` передаётся как `aria-selected` (роли `option`, `tab`, `row`, `gridcell`, `treeitem`) или `aria-current`.
- `P3`: в `forced-colors` выбранная ячейка обведена контуром `Highlight`.
- `P3`: у недоступной `dynamic`-ячейки курсор `default`.

Затронуты общие классы `EnabledInclude` и `EventClickInclude`. Тесты `constructor` + `d1`: `7233/7233`; два ожидания старого поведения (`readonly`-ссылка) обновлены. Оценка после исправлений: `A` (`100`).

**Дополнение:** у недоступной ссылки (`disabled`, `readonly`, `loading`) убирается `href`, чтобы она не открывалась средней кнопкой и из контекстного меню. Без `href` ссылка без `dynamic` не получает фокус с клавиатуры, так же ведёт себя `Button`.
