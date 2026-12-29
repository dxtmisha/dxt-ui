# Код-ревью: `Tag.ts`

- **Файл**: [Tag.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/Tag.ts)
- **Сущность**: `Tag` (класс-оркестратор бизнес-логики, ARIA и событий компонента `Tag`)
- **Зависимости**: `DesignLogicAbstract`, `isFilled` (`@dxtmisha/functional`), `AriaStaticInclude`, `EnabledInclude`, `LabelInclude`, `TextInclude`, `IconInclude`, `IconLiteInclude`, `SkeletonInclude`

## 1. Резюме и оценка качества

- **Оценка**: **F (49/100) -> C (79/100)** *(расчётная оценка после автофиксов `88/100`, ограничена потолком `C (79/100)` и заморожена до решения 1 поведенческого `P1` по ARIA-роли при `ariaLabel` на generic-элементе `span`/`div`)*
- **Вердикт**: Архитектура оркестратора на базе `DesignLogicAbstract` чистая и ленивая, SSR-безопасная и без утечек памяти. Неповеденческие баги `P1` и замечания `P2` исправлены на месте: убран невалидный `aria-disabled` с неинтерактивного корневого `<span>`/`<div>`, добавлена защита `get tag()` от пустых/пробельных строк, устранена рассинхронизация реактивного сброса `iconClose` с переводом на `IconLiteInclude`, выровнено состояние `readonly`/`disabled` кнопки закрытия. Остаётся 1 поведенческий `P1` (`aria-label` на generic `<span>`/`<div>` без ARIA-роли).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Чистый оркестратор `DesignLogicAbstract` с DI (`TagConstructors`), алфавитным `constructorItems` и ленивым созданием зависимостей (`canCreate`). |
| Dependencies & Usages | A | Корректные границы слоёв, нет циклических импортов; после фикса `aria` экземпляр `EnabledInclude` не создаётся на статических тегах без `closable`. |
| Modernity vs Legacy | A | Использует `DesignLogicAbstract`, `IconLiteInclude`, `TextInclude`, `AriaStaticInclude`, без устаревших обёрток. |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён (`aria`, `binds`, `classes`, `tag` -> `getCloseBinds` -> `onClose`); нет лишних `computed()`. |
| Security | A | Отсутствуют `innerHTML`, `eval`, небезопасные URL и регулярные выражения. |
| Accessibility & ARIA | C | Исправлены `aria-disabled` на `<span>`, `readonly` на `<button>` и пробельный `ariaLabel`; остаётся поведенческий `P1`: `aria-label` на `<span>`/`<div>` без `role`. |
| SSR & Isomorphism | A | Нет обращений к `window`/`document`; `TextInclude` изолирован через `ServerStorage`. |
| Memory Safety | A | Таймеров, глобальных слушателей и наблюдателей нет. |
| Bugs & Edge Cases | A | Исправлены крэш `tag: ''`/`'   '` и реактивный сброс `iconClose` на `'   '`/`{}`; числовой `label: 0` обрабатывается `LabelInclude`. |
| Unit Tests | F | Каталог `packages/constructor/src/constructors/Tag/__tests__/` (`Tag.unit.test.ts`, `Tag.test.ts`, `Tag.ssr.test.ts`) ещё не создан. |
| Project Rules | A | Явные типы возврата, двуязычный TSDoc EN/RU, нет `any`, нет сокращений. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **[Tag.ts:103-111](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/Tag.ts#L103-L111) — `P1` (Accessibility & ARIA, неповеденческий баг) + `P2` (Edge Cases)**
   - **Причина**:
     - `get aria()` добавлял `...AriaStaticInclude.disabled(this.i('enabled').isDisabled)` на корневой элемент (`<span>`/`<div>` с неявной ролью `generic`). Спецификация WAI-ARIA 1.2 запрещает `aria-disabled` на generic-элементах (`axe-core`: `aria-allowed-attr` / `aria-prohibited-attr`), а единственная интерактивная кнопка закрытия уже получает нативный `disabled` через `getCloseBinds()`. Кроме того, вызов `this.i('enabled')` в `get aria()` преждевременно инстанцировал `EnabledInclude` даже на простых статических тегах.
     - Пробельный `ariaLabel` (`'   '`) эмитил пустой атрибут `aria-label="   "`; добавлен `.trim()`.
   - **Проверка**: Контракт `D1Tag.stories.ts` (`TagTestStates`) проверяет класс `d1-tag--disabled` на корне и `:disabled` на `<button>`, а `hide` по-прежнему возвращает `aria-hidden="true"`.

2. **[Tag.ts:13-27, 63-70](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/Tag.ts#L13-L27) — `P1` (Bugs & Edge Cases / Reactivity, неповеденческий баг)**
   - **Причина**:
     - `iconClose` проверял `isFilled(this.props.iconClose)` только в `canCreate`, но после первичного создания (например, `iconClose: 'close'`) при реактивном обновлении `props.iconClose` на `'   '` или `{}` фабрика `() => ({ icon: this.props.iconClose })` передавала сырое значение в `IconLiteInclude.isIcon()` (`Boolean('   ') === true`, `Boolean({}) === true`), рендеря сломанную пустую иконку.
     - Для `iconClose` использовался полный `IconInclude` вместо `IconLiteInclude`, хотя ни одно из расширенных свойств `IconPropsInclude` (`selected`, `iconTurn`, `iconHide`, `iconPalette`, `iconDir`, `iconAttrs`) не передаётся; при этом `IconInclude` навешивал на иконку закрытия `animationType: 'type2'` (`clip-path: inset(0 0 0 0)`), `start: false`, `end: false`.
   - **Решение**: Заменено на `IconLiteInclude` (как в `CollageItem.ts` и `BreadcrumbItem.ts`) и `() => ({ icon: isFilled(this.props.iconClose) ? this.props.iconClose : undefined })`.

3. **[Tag.ts:139-141](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/Tag.ts#L139-L141) — `P1` (Bugs & Edge Cases / SSR, неповеденческий баг)**
   - **Причина**: `this.props.tag ?? 'span'` возвращал пустую или пробельную строку (`''` / `'   '`), что вызывает `DOMException` (`InvalidCharacterError`) в `document.createElement('')` на клиенте и невалидную разметку `<>` при SSR.
   - **Решение**: Заменено на `this.props.tag?.trim() || 'span'` (по образцу `LabelInclude.ts:153`).

4. **[Tag.ts:119-131, 149-160](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/Tag.ts#L149-L160) — `P2` (Accessibility & ARIA / Light Optimization)**
   - **Причина**:
     - `getCloseBinds()` передавал `disabled: enabled.isDisabled` (`false` в активном состоянии) вместо `enabled.isDisabledOrUndefined` (как в `Button.ts:191`) и не выставлял `aria-disabled="true"` при `readonly && !disabled`, хотя `onClose` блокирует событие через `!this.i('enabled').isEnabled`.
     - В `get binds()` и `get classes()` убрано лишнее поверхностное копирование `{ ... }` поверх уже свежих объектов.
   - **Проверка**: Запуск `tsc`/`eslint`/`vitest` делегирован централизованному оркестратору по правилам изоляции.

```diff
-import { IconInclude } from '../Icon'
+import { IconInclude, IconLiteInclude } from '../Icon'
...
-  iconClose: typeof IconInclude
+  iconClose: typeof IconLiteInclude
...
     iconClose: {
-      item: IconInclude,
+      item: IconLiteInclude,
       canCreate: () => Boolean(this.props.closable && isFilled(this.props.iconClose)),
       parameters: () => [
-        () => ({ icon: this.props.iconClose }),
+        () => ({ icon: isFilled(this.props.iconClose) ? this.props.iconClose : undefined }),
         this.naming,
         this.components
       ]
     },
...
   get aria(): AriaList {
     if (this.props.hide) {
       return AriaStaticInclude.hidden()
     }
 
-    return {
-      ...AriaStaticInclude.label(this.props.ariaLabel),
-      ...AriaStaticInclude.disabled(this.i('enabled').isDisabled)
-    }
+    return AriaStaticInclude.label(this.props.ariaLabel?.trim())
   }
 
   get binds(): ConstrBind {
-    return {
-      ...this.aria
-    }
+    return this.aria
   }
 
   get classes(): ConstrClassObject {
-    return {
-      ...this.callInstance('skeleton', item => item.classes, {})
-    }
+    return this.callInstance('skeleton', item => item.classes, {})
   }
 
   get tag(): string {
-    return this.props.tag ?? 'span'
+    return this.props.tag?.trim() || 'span'
   }
 
   getCloseBinds(): ConstrBind {
     const enabled = this.i('enabled')
     const closeLabel = this.i('text').close
 
     return {
       type: 'button',
-      disabled: enabled.isDisabled,
+      disabled: enabled.isDisabledOrUndefined,
+      ...(enabled.isReadonly && !enabled.isDisabled ? AriaStaticInclude.disabled(true) : {}),
       ...AriaStaticInclude.label(closeLabel),
       onClick: this.onClose
     }
   }
```

## 3. Детальные замечания и баги (P0–P3)

### [P1 — Поведенческий блокер] `aria-label` на корневом `<span>`/`<div>` без допустимой ARIA-роли (`aria-prohibited-attr`)

- **Место**: [Tag.ts:103-111](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/Tag.ts#L103-L111) (во взаимодействии с [TagDesign.tsx:180-191](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/TagDesign.tsx#L180-L191))
- **Почему важно**: По спецификации WAI-ARIA 1.2 (§5.2.8.5 Prohibited Attributes) и HTML-AAM атрибут `aria-label` **запрещён** на элементах с неявной ролью `generic` (`<span>`, `<div>`). Аудит `axe-core` падает с нарушением уровня `serious` (`aria-prohibited-attr`), а скринридеры (NVDA, VoiceOver) игнорируют `aria-label` на `<span>` без роли — в частности, тег только с точкой `<D1Tag dot aria-label="Online" />` оказывается полностью немым.
- **Детерминированная трасса воспроизведения**:
  1. Входные данные: `<D1Tag dot aria-label="In stock" />` (или `<D1Tag closable aria-label="Filter: Organic" label="Organic" />`), где `props.tag` по умолчанию `'span'`, `props.hide` не задан.
  2. `Tag.get aria()` ([Tag.ts:104-110](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/Tag.ts#L104-L110)) возвращает `{ 'aria-label': 'In stock' }` без атрибута `role`.
  3. `Tag.get binds()` ([Tag.ts:119-121](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/Tag.ts#L119-L121)) передаёт `{ 'aria-label': 'In stock' }` в `TagDesign.initRender()` ([TagDesign.tsx:180-191](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/TagDesign.tsx#L180-L191)).
  4. Фактический результат: `<span class="d1-tag d1-tag--dot ..." aria-label="In stock"><span class="d1-tag__indicator" aria-hidden="true"></span></span>` -> нарушение WAI-ARIA 1.2 / `axe-core` `aria-prohibited-attr`.
  5. Ожидаемый контракт: при наличии непустого `ariaLabel` на generic-теге (`span` / `div`) элемент должен иметь валидную ARIA-роль, допускающую `aria-label`, с возможностью переопределения через внешние атрибуты (как в `Badge.ts:118-124` и `BadgeDesign.tsx:131-133`), но с учётом `closable` (при `closable: true` нельзя использовать `role="img"`, так как `childrenArePresentational: true` скроет кнопку `<button class="...__close">` от скринридеров).
- **Почему заморожено (требуется подтверждение разработчика)**: Выбор конкретной ARIA-роли меняет DOM-контракт компонента и требует выбора между двумя вариантами:
  - **Вариант A (рекомендуемый, по аналогии с `Badge` + поддержка `closable`)**: на `span`/`div` при непустом `ariaLabel` задавать `role="group"`, если `closable: true` (сохраняя доступность `<button>`), и `role="img"` (со скрытием видимой метки `aria-hidden="true"` при наличии `ariaLabel`), если `!closable`, а в `TagDesign.tsx` поставить `this.item.binds` перед `this.getAttrs()`, чтобы переданный пользователем `role="status"` переопределял роль по умолчанию.
  - **Вариант B**: всегда задавать `role="group"` на `span`/`div` при непустом `ariaLabel` (и опционально добавить `AriaRolePropsInclude` в `TagPropsBasic`), поставив `this.item.binds` перед `this.getAttrs()`.

```diff
--- a/packages/constructor/src/constructors/Tag/Tag.ts
+++ b/packages/constructor/src/constructors/Tag/Tag.ts
   get aria(): AriaList {
     if (this.props.hide) {
       return AriaStaticInclude.hidden()
     }
 
-    return AriaStaticInclude.label(this.props.ariaLabel?.trim())
+    const ariaLabel = this.props.ariaLabel?.trim()
+
+    if (!ariaLabel) {
+      return {}
+    }
+
+    const isGenericTag = this.tag === 'span' || this.tag === 'div'
+
+    return {
+      ...(isGenericTag ? AriaStaticInclude.role(this.props.closable ? 'group' : 'img') : {}),
+      ...AriaStaticInclude.label(ariaLabel)
+    }
   }
```

```diff
--- a/packages/constructor/src/constructors/Tag/TagDesign.tsx
+++ b/packages/constructor/src/constructors/Tag/TagDesign.tsx
     return h(
       this.item.tag,
       mergeProps(
-        this.getAttrs(),
         this.item.binds,
+        this.getAttrs(),
         {
           ref: this.element,
           class: this.classes?.value.main,
           style: this.styles?.value
         }
       ),
       children
     )
```
