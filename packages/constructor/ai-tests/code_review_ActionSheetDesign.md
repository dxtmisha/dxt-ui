# Код-ревью файла: `ActionSheetDesign.tsx`

- **Файл:** [ActionSheetDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ActionSheet/ActionSheetDesign.tsx)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-20
- **Статус:** **FROZEN (`C — 85/100`, `P1` `aria-hidden=""` в браузере)**

---

## 1. Резюме и оценка качества

**Итоговая оценка:** **C — 85 / 100** *(база `100`, −`10` `P1` `aria-hidden=""` на `.d1-actionSheet__tab` в живом браузере, −`3` `P2` hardcoded `'data-touch': 'touch'` при `touchClose: false`, −`2` `P3` вызов `this.item.touchBinds` до проверки `if (this.props.touchClose)`)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое расширение `ModalDesignAbstract` |
| Dependencies & Usages | A | Чистые type-only импорты |
| Modernity vs Legacy | A | `mergeProps`, системные метки `// :classes [!]` |
| Component / Class / Hook Design | B | `'data-touch': 'touch'` задан всегда, даже при `touchClose: false` |
| Security | A | XSS безопасно экранируется (`0` внедрённых тегов) |
| Accessibility & ARIA | C | В браузере `.d1-actionSheet__tab` имеет `aria-hidden=""` вместо `"true"` |
| SSR & Isomorphism | A | `ActionSheet.ssr.test.ts` — `4/4` passed |
| Memory Safety | A | Нет слушателей и таймеров |
| Bugs & Edge Cases | B | Длинный неразрывный токен переполняет `.d1-actionSheet__body` (см. `style.scss`) |
| Unit Tests | A | `ActionSheetDesign.test.ts` — `5/5` passed |
| Project Rules | A | Двуязычный JSDoc, `eslint`/`vue-tsc` — `0` ошибок |

---

## 2. Применённые автоматические исправления

Автоматические исправления не применялись — ревью выполнено в режиме аудита.

---

## 3. Подробные замечания и баги (`P0`–`P3`)

### `P1` — `ActionSheetDesign.tsx:127-131` — `.d1-actionSheet__tab` рендерится с `aria-hidden=""` вместо `"true"`
- **Факт (живой браузер):** `element.getAttribute('aria-hidden')` на `.d1-actionSheet__tab` возвращает `""` (пустую строку) вместо `"true"`.
- **Почему важно:** по ARIA 1.2 `aria-hidden` допускает только `'true'` или `'false'`, а не пустой булев атрибут. Рекомендуется проверить/заменить через `...AriaStaticInclude.hidden()` и подтвердить в браузере (также проверить сборку `d1`/`constructor` на актуальность).

### `P2` — `ActionSheetDesign.tsx:99` — `'data-touch': 'touch'` задан всегда
- Даже при `touchClose: false` корневой элемент получает `data-touch="touch"`. Лучше выставлять `data-touch` условно при `this.props.touchClose`.

### `P3` — `ActionSheetDesign.tsx:116` — `const touchBinds = this.item.touchBinds` до `if (this.props.touchClose)`
- Можно вызывать `this.item.touchBinds` только внутри ветки `if (this.props.touchClose)` (при сохранении очистки в `ActionSheet.ts` при смене `touchClose`).
