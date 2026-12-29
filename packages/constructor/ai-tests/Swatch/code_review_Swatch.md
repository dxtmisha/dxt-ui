# Код-ревью: `Swatch.ts`

Цель: [Swatch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts)

## 1. Резюме и оценка качества

- **Итоговая оценка**: `22/100 (F)` -> `65/100 (D)` *(финализация заморожена из-за 3 нерешённых поведенческих/архитектурных `P1` и 1 поведенческого `P2`-замечания по A11y)*.
- **Краткий итог**: Немедленно устранены 3 объективных неповеденческих `P1`-бага и 1 группа `P2`-дефектов: исправлено подключение `LabelInclude` (`alternativeSlots = true` — слот `#label` теперь рендерится, а `#default` перестал дублироваться в заголовке), закрыта SSR-инъекция CSS-свойств через `Swatch.sanitizeColor()` для `item.color`/`item.colorSecondary`, исправлен селектор фокуса и добавлены гарды `event.isComposing`/`isMetaKey(event)` + ленивый `isRtl()` в `onKeydown()`, устранена преждевременная инициализация `TextInclude` при отсутствии `outOfStock`. Остаются 3 нерешённых `P1`-блокера, требующих согласования с разработчиком: отсутствие roving `tabindex` (`0` / `-1`) в режиме `radiogroup`, схлопывание `readonly` в `disabled` без `aria-readonly`, и мёртвые записи `icon`/`image` в экспортируемом типе `SwatchConstructors` и `constructorItems`.

| Категория | Оценка (до -> после) | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | `C` -> `C` | Хорошая база `DesignLogicAbstract`, но в `SwatchConstructors` и `constructorItems` остались неиспользуемые `icon` и `image` с несовместимым контрактом пропсов (`P1`). |
| Dependencies & Usages | `B` -> `B` | Переиспользованы `isMetaKey`, `isRtl`, `isString`, `AriaStaticInclude`; лишние импорты `IconInclude`/`ImageInclude` ждут удаления вместе с `SwatchConstructors`. |
| Modernity vs Legacy | `B` -> `A` | Заменена ручная проверка `getComputedStyle(...).direction` на изоморфный `isRtl()` и `AriaStaticInclude`. |
| Component / Class / Hook Design | `D` -> `C` | Исправлен `LabelInclude` (`alternativeSlots = true`) и ленивый `text`; остаются roving `tabindex`, `readonly` и мёртвые `constructorItems`. |
| Security | `F` -> `A` | Закрыта SSR CSS-инъекция в `getItemStyles()` через `Swatch.sanitizeColor()`. |
| Accessibility & ARIA | `D` -> `C` | Исправлены `onKeydown` (IME/модификаторы/селектор) и `aria-labelledby` на `#label`, но не хватает roving `tabindex` в `radiogroup`, `aria-readonly` и учёта `caption` в `aria-label`. |
| SSR & Isomorphism | `B` -> `A` | Полностью SSR-безопасен; `isRtl()` и `isDomRuntime()` защищают браузерные API; `sanitizeColor()` защищает SSR `stringifyStyle`. |
| Memory Safety | `A` -> `A` | Все реактивные сущности (`computed`, `ModelValueInclude`) создаются внутри `this.scope.run(...)` и очищаются при размонтировании. |
| Bugs & Edge Cases | `F` -> `B` | Устранены дублирование `#default`-слота, поломка `#label`-слота, перехват `Alt+ArrowLeft`, сбой фокуса при наличии других `<button>` и `split`-класс без визуального образца. |
| Unit Tests | `F` -> `F` | Тесты `packages/constructor/src/constructors/Swatch/__tests__/` отсутствуют. |
| Project Rules | `B` -> `A` | Порядок членов класса, явные типы возврата, нулевые сокращения, двуязычный TSDoc и `AriaStaticInclude` соблюдены. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

### 2.1. `P1` (неповеденческий баг) — `LabelInclude` без `alternativeSlots = true` ломал `#label` и дублировал `#default`
- **Файл и строки**: [Swatch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L105-L120) *(исходно L83-L92)*.
- **Категория**: Bugs & Edge Cases / Accessibility & ARIA.
- **Причина**: В `SwatchSlots` слот `#default` предназначен для дополнительного контента в корне (рендерится в `SwatchDesign.tsx` через `this.initSlot('default', children)`), а `#label` — для заголовка группы. Без 7-го аргумента `alternativeSlots = true` класс `LabelInclude` искал слот `default` вместо `label`: в результате `#label` полностью игнорировался, а `#default` рендерился дважды (внутри `.header` в роли `aria-labelledby` и повторно в конце корня). Также `canCreate` сужен до `this.slots?.label`, чтобы передача только `#default` не создавала `LabelInclude` впустую.
- **Дифф**:
```diff
     label: {
       item: LabelInclude,
-      canCreate: () => LabelInclude.is(this.props, this.slots),
+      canCreate: () => LabelInclude.is(
+        this.props,
+        this.slots?.label ? { label: this.slots.label } : undefined
+      ),
       parameters: () => [
         this.props,
         this.naming,
         undefined,
-        this.slots
+        this.slots,
+        undefined,
+        undefined,
+        true
       ]
     },
```
- **Проверка**: делегирована централизованной верификации оркестратора.

### 2.2. `P1` (неповеденческий баг безопасности — OWASP) — SSR CSS-инъекция через `item.color` и `item.colorSecondary`
- **Файл и строки**: [Swatch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L49-L87), [L191-L193](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L191-L193), [L236-L265](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L236-L265) *(исходно L164-L166, L210-L240)*.
- **Категория**: Security (OWASP).
- **Причина**: Vue SSR `stringifyStyle` (`@vue/shared`) конкатенирует CSS-переменные напрямую как `${normalizedKey}:${value};` без фильтрации `;` и CSS-функций. Передача `item.color = "red; background-image: url(https://evil.example/x)"` (из внешнего каталога/CMS) приводила к инъекции произвольных CSS-деклараций в `style="..."` при SSR (ср. аналогичный гард в [Image.ts:292](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Image/Image.ts#L292)). Добавлен статический санитизатор `Swatch.sanitizeColor()` с линейным regex без риска ReDoS, отклоняющий `;{}<>'"\\\r\n`, комментарии `/* */`, `url(`, `expression(` и `@import`. Он применён единообразно в `getItemStyles()`, `isVisualSwatch()` и `getItemClasses()`.
- **Дифф**:
```diff
+/** Pattern matching unsafe CSS tokens rejected in inline custom properties / Паттерн небезопасных CSS-конструкций, отклоняемых в инлайн-переменных */
+const CSS_UNSAFE_COLOR_PATTERN = /[;{}<>'"\\\r\n]|\/\*|\*\/|\b(?:url|expression)\s*\(|@import\b/i
...
+  static sanitizeColor(color?: string): string | undefined {
+    if (!isString(color) || !isFilled(color)) {
+      return undefined
+    }
+
+    const trimmed = color.trim()
+
+    if (trimmed.length === 0 || CSS_UNSAFE_COLOR_PATTERN.test(trimmed)) {
+      return undefined
+    }
+
+    return trimmed
+  }
...
   getItemStyles(item: SwatchItem): ConstrStyles {
     const styles: ConstrStyles = {}
+    const color = Swatch.sanitizeColor(item.color)
+    const colorSecondary = Swatch.sanitizeColor(item.colorSecondary)

-    if (isFilled(item.color)) {
-      styles[this.naming.getStyle('color')] = item.color
+    if (color) {
+      styles[this.naming.getStyle('color')] = color
     }

-    if (isFilled(item.colorSecondary)) {
-      styles[this.naming.getStyle('color-secondary')] = item.colorSecondary
+    if (colorSecondary) {
+      styles[this.naming.getStyle('color-secondary')] = colorSecondary
     }

     return styles
   }
```
- **Проверка**: делегирована централизованной верификации оркестратора.

### 2.3. `P1` (неповеденческий баг) — `onKeydown`: перехват IME/`Alt+ArrowLeft`, ложный селектор `'button'` и `getComputedStyle` на каждое нажатие
- **Файл и строки**: [Swatch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L298-L393) *(исходно L268-L353)*.
- **Категория**: Bugs & Edge Cases / Accessibility & ARIA / Performance.
- **Причина**:
  1. Отсутствовали обязательные гарды `event.isComposing || isMetaKey(event)` — `Alt+ArrowLeft` (навигация «Назад» в браузере) и ввод IME перехватывались и отменялись через `event.preventDefault()`.
  2. `this.element.value.querySelectorAll('button')` захватывал любые сторонние `<button>` в слотах `#label` (например, «Таблица размеров»), `#default` или `#item`, смещая `buttons[targetIndex]` и переводя фокус на чужую кнопку. Заменено на точный BEM-селектор `` `button.${this.naming.getSubClass('item')}` ``.
  3. Ручной `getComputedStyle(this.element.value!).direction === 'rtl'` вызывался до `switch (event.key)` (вынужденный style recalc на `Tab`/`Enter`/`Space`) и не учитывал `[dir="rtl"]` в JSDOM. Заменено на ленивый проектный вызов `isRtl(this.element.value)` строго внутри `ArrowRight`/`ArrowLeft`.
  4. Вычисление индекса обёрнуто в гарантированно неотрицательную формулу `(((index + (step * offset)) % items.length) + items.length) % items.length`.
- **Дифф**:
```diff
   protected onKeydown(event: KeyboardEvent, index: number): void {
+    if (event.isComposing || isMetaKey(event)) {
+      return
+    }
+
     const state = this.i('state')
     const items = state.getItems()

     if (items.length === 0) {
       return
     }

-    const isRtl = isDomRuntime()
-      && Boolean(this.element.value)
-      && getComputedStyle(this.element.value!).direction === 'rtl'
     let step = 0
     let targetIndex: number | undefined

     switch (event.key) {
       case 'ArrowRight':
-        step = isRtl ? -1 : 1
+        step = isRtl(this.element.value) ? -1 : 1
         break
       case 'ArrowLeft':
-        step = isRtl ? 1 : -1
+        step = isRtl(this.element.value) ? 1 : -1
         break
...
     if (step !== 0) {
       for (let offset = 1; offset <= items.length; offset++) {
-        const candidate = (index + step * offset + items.length) % items.length
+        const candidate = (((index + (step * offset)) % items.length) + items.length) % items.length
...
     if (isDomRuntime() && this.element.value) {
-      const buttons = this.element.value.querySelectorAll<HTMLButtonElement>('button')
+      const itemSelector = `button.${this.naming.getSubClass('item')}`
+      const buttons = this.element.value.querySelectorAll<HTMLButtonElement>(itemSelector)
       buttons[targetIndex]?.focus()
     }
   }
```
- **Проверка**: делегирована централизованной верификации оркестратора.

### 2.4. `P2` — Ленивое создание `TextInclude`, использование `AriaStaticInclude` и согласованность класса `split`
- **Файл и строки**: [Swatch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L204-L246) *(исходно L177-L219)*.
- **Категория**: Performance / Project Rules / Bugs & Edge Cases.
- **Причина**:
  1. `this.i('text').unavailable` вызывался безусловно на каждом варианте, мгновенно инстанцируя `TextInclude`, даже если ни один элемент не имеет `outOfStock: true`. Добавлен гард `item.outOfStock ? this.i('text').unavailable : undefined`.
  2. Ручная сборка `'aria-pressed'` / `'role'` / `'aria-checked'` заменена на `AriaStaticInclude.pressed()` / `role()` / `checked()`.
  3. Модификатор `split` в `getItemClasses()` теперь выставляется только при `isVisual && Boolean(Swatch.sanitizeColor(item.colorSecondary))`, чтобы текстовый вариант без `color`/`image` не получал модификатор двухцветного образца.
- **Дифф**:
```diff
-    const unavailableText = this.i('text').unavailable
+    const unavailableText = item.outOfStock ? this.i('text').unavailable : undefined
...
       ...(this.props.multiple
-        ? { 'aria-pressed': selected ? 'true' : 'false' }
+        ? AriaStaticInclude.pressed(selected)
         : {
-            'role': 'radio',
-            'aria-checked': selected ? 'true' : 'false'
+            ...AriaStaticInclude.role('radio'),
+            ...AriaStaticInclude.checked(selected)
           }),
...
+    const isVisual = this.isVisualSwatch(item)
     return {
...
-      [this.naming.getStatusClass('visual')]: this.isVisualSwatch(item),
-      [this.naming.getStatusClass('split')]: isFilled(item.colorSecondary)
+      [this.naming.getStatusClass('visual')]: isVisual,
+      [this.naming.getStatusClass('split')]: isVisual && Boolean(Swatch.sanitizeColor(item.colorSecondary))
     }
```
- **Проверка**: делегирована централизованной верификации оркестратора.

## 3. Детальные замечания и баги (P0–P3)

### 3.1. `[P1 — Поведенческий / A11y — ЗАМОРОЖЕНО]` Отсутствует roving `tabindex` (`0` / `-1`) для `role="radiogroup"` + `role="radio"`
- **Файл и строки**: [Swatch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L204-L227).
- **Описание**: В одиночном режиме (`multiple !== true`) контейнер списка имеет `role="radiogroup"`, а каждая кнопка — `role="radio"`, однако ни один элемент не получает атрибут `tabindex`. В результате все доступные `<button>` имеют нативный `tabindex="0"`.
- **Почему это важно**: Стандарт WAI-ARIA APG для паттерна Radio Group (и проектный стандарт WCAG 2.2 AA) требует, чтобы `radiogroup` был **единой точкой остановки `Tab`**: активный (или первый доступный при отсутствии выбора) элемент должен иметь `tabindex="0"`, а остальные — `tabindex="-1"`, с переключением фокуса стрелками. Без этого пользователь клавиатуры вынужден нажимать `Tab` по каждому из 10–20 цветовых вариантов.
- **Детерминированный сценарий воспроизведения**:
  1. Конкретный вход / состояние: `<D1Swatch value="cream" :items="[{ value: 'forest', label: 'Forest' }, { value: 'cream', label: 'Cream' }, { value: 'navy', label: 'Navy' }]" />`.
  2. Точный путь выполнения: `SwatchDesign.renderItem()` -> `Swatch.getItemBinds(item, index)` ([Swatch.ts:216-226](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L216-L226)) возвращает объект без свойства `tabindex`.
  3. Сломанный результат vs Ожидаемый контракт: все 3 `<button role="radio">` попадают в порядок `Tab` (3 нажатия `Tab` вместо 1), тогда как ожидается `tabindex="0"` на `'cream'` (выбранный и не отключённый) и `tabindex="-1"` на `'forest'` и `'navy'`.
- **Предлагаемое исправление (требует согласования разработчика)**:
```diff
+  protected getActiveTabIndex(): number {
+    const state = this.i('state')
+    const items = state.getItems()
+    const selectedIndex = items.findIndex(
+      entry => state.isSelected(entry.value) && !state.isItemDisabled(entry)
+    )
+
+    if (selectedIndex >= 0) {
+      return selectedIndex
+    }
+
+    return items.findIndex(entry => !state.isItemDisabled(entry))
+  }
...
       ...(this.props.multiple
         ? AriaStaticInclude.pressed(selected)
         : {
             ...AriaStaticInclude.role('radio'),
-            ...AriaStaticInclude.checked(selected)
+            ...AriaStaticInclude.checked(selected),
+            'tabindex': disabled ? undefined : (index === this.getActiveTabIndex() ? 0 : -1)
           }),
```

### 3.2. `[P1 — Поведенческий / A11y — ЗАМОРОЖЕНО]` Режим `readonly` отключает кнопки через `disabled` и не выставляет `aria-readonly="true"`
- **Файл и строки**: [Swatch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L163-L174), [L207](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L207), [L222](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L222).
- **Описание**: Из-за того что `SwatchState.isItemDisabled()` возвращает `true` при `readonly: true`, `getItemBinds()` выставляет нативный HTML `disabled: true` на всех кнопках, а `ariaList` не выставляет `aria-readonly="true"` (в `role="radiogroup"`).
- **Почему это важно**: Пользователь клавиатуры и скринридера не может сфокусироваться на группе в режиме `readonly` и прочитать выбранное значение; визуально `readonly` неотличим от `disabled`.
- **Детерминированный сценарий воспроизведения**:
  1. Конкретный вход / состояние: `<D1Swatch readonly value="s" :items="[{ value: 's', label: 'S' }, { value: 'm', label: 'M' }]" />`.
  2. Точный путь выполнения: `Swatch.ariaList` ([Swatch.ts:163-174](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L163-L174)) не вызывает `AriaStaticInclude.readonly(this.i('enabled').isReadonly)`; одновременно `Swatch.getItemBinds()` ([Swatch.ts:207,222](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L207)) ставит `disabled: true`.
  3. Сломанный результат vs Ожидаемый контракт: `<div role="radiogroup">` без `aria-readonly="true"` и кнопки `<button disabled>`; ожидается `aria-readonly="true"` на `radiogroup` (при `!multiple`), сохранение фокуса кнопок и блокировка изменения значения в `select()`/`clear()`/`onKeydown()`.
- **Предлагаемое исправление (требует согласования разработчика совместно с [code_review_SwatchState.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Swatch/code_review_SwatchState.md))**:
```diff
   get ariaList(): AriaList {
     const labelId = this.callInstance('label', item => (item.is ? item.id : undefined))
     const aria: AriaList = AriaStaticInclude.role(this.props.multiple ? 'group' : 'radiogroup')

     if (this.props.ariaLabel) {
       Object.assign(aria, AriaStaticInclude.label(this.props.ariaLabel))
     } else if (labelId) {
       Object.assign(aria, AriaStaticInclude.labelledby(labelId))
     }

+    if (!this.props.multiple && this.i('enabled').isReadonly) {
+      Object.assign(aria, AriaStaticInclude.readonly(true))
+    }
+
     return aria
   }
```

### 3.3. `[P1 — Архитектура / Публичный тип — ЗАМОРОЖЕНО]` Неиспользуемые `icon: IconInclude` и `image: ImageInclude` в `SwatchConstructors` и `constructorItems`
- **Файл и строки**: [Swatch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L20-L21), [L36-L39](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L36-L39), [L93-L108](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L93-L108).
- **Описание**: `IconInclude` и `ImageInclude` импортированы, объявлены в экспортируемом типе `SwatchConstructors` и зарегистрированы в `constructorItems`, но ни `Swatch.ts`, ни `SwatchDesign.tsx` ни разу не вызывают `this.i('icon')`, `this.i('image')` или `callInstance('icon'|'image', ...)`. Более того, `SwatchProps` не расширяет `IconPropsInclude`/`ImagePropsInclude` (`props.icon` и `props.image` отсутствуют — вместо них используются `props.iconCheck` и `item.image`), поэтому при прямом обращении к `instance.i('icon')` или `instance.i('image')` инстансы окажутся функционально неработоспособными.
- **Почему это важно**: Нарушает правило нулевого мёртвого кода в `constructorItems` (`constructor-architecture-and-scaffolding.md`, раздел 9), тянет ненужные runtime-импорты `IconInclude`/`ImageInclude` в бандл `Swatch` и вводит в заблуждение потребителей `SwatchConstructors` при DI. Удаление ключей из экспортируемого типа `SwatchConstructors` является изменением публичного контракта, поэтому заморожено до подтверждения разработчика.
- **Детерминированный сценарий воспроизведения**:
  1. Конкретный вход / состояние: `const swatch = new Swatch(props, element, naming, components, slots, emits)` с `iconCheck: 'check'` и `items: [{ value: 'a', label: 'A', image: '/a.jpg' }]`.
  2. Точный путь выполнения: поиск по всему каталогу `packages/constructor/src/constructors/Swatch/` подтверждает 0 обращений к `'icon'` и `'image'` через `i()`/`callInstance()`. `SwatchDesign.tsx` рендерит их напрямую через `this.components?.render('image'|'icon', ...)`. Вызов `swatch.i('image').is` вернёт `false`, так как `props.image` не существует в `SwatchProps`.
  3. Сломанный результат vs Ожидаемый контракт: мёртвые DI-записи с несовместимым контрактом вместо чистого `SwatchConstructors` без `icon`/`image`.
- **Предлагаемое исправление (требует согласования разработчика)**:
```diff
-import { IconInclude } from '../Icon'
-import { ImageInclude } from '../Image'
...
 export type SwatchConstructors = {
   enabled: typeof EnabledInclude
-  icon: typeof IconInclude
-  image: typeof ImageInclude
   label: typeof LabelInclude
   model: typeof ModelValueInclude<SwatchValue>
   skeleton: typeof SkeletonInclude
   state: typeof SwatchState
   text: typeof TextInclude
 }
```
*(и удалить соответствующие блоки `icon` и `image` из `constructorItems`)*.

### 3.4. `[P2 — Поведенческий / A11y]` Безусловный `aria-label` на текстовых вариантах скрывает `caption` и текст кастомного `#item`-слота от скринридеров
- **Файл и строки**: [Swatch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L209-L212), [L221](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L221).
- **Описание**: `getItemBinds()` всегда задаёт `'aria-label': ariaLabel` (равный `item.label` или `${item.label}, ${unavailableText}`), даже для текстовых вариантов с видимой дополнительной подписью `item.caption` (например, `{ value: '500g', label: '500 g', caption: 'Popular' }` в `D1Swatch.stories.ts`) и для кастомного слота `#item`.
- **Почему это важно**: По алгоритму WAI-ARIA Accessible Name Calculation атрибут `aria-label` полностью перекрывает текстовое содержимое потомков `<button>`, из-за чего пользователи скринридеров никогда не слышат `item.caption` (`"Popular"`, `"-15%"`, цену) или текст из `#item`-слота. Рекомендуется включать непустой `item.caption` в формируемый `ariaLabel` (например, `` `${item.label}, ${item.caption}` ``) либо не дублировать `aria-label` на текстовых кнопках без `outOfStock`.
