# Код-ревью: `Mask` оркестратор (`packages/constructor/src/constructors/Mask/Mask.ts`)

## 1. Executive Summary & Quality Score

- **Оценка:** **88 / 100 (B) → 100 / 100 (A)** (полный регресс 2026-12-23: `placeholder` из `inputAttrs` сохраняется, добавлены `d1-mask--ltr` для числовых/валютных/датовых/временных масок и `spellcheck: false` перед `inputAttrs`; подтверждено `130/130` Vitest и Chromium)
- **Гейт:** **Fast Track** (`0` нерешённых `P0`, `0` нерешённых `P1`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистый `DesignLogicAbstract` с 25 ленивыми зависимостями в алфавитном порядке и полным DI |
| Dependencies & Usages | A | Все `parameters` передаются ленивыми геттерами `() => this.i(...)`, порядок параметров соблюдён |
| Modernity vs Legacy | A | `mergeProps(this.props.inputAttrs ?? {}, ...)`, `GeoRef.getStandard()`, строгий `MaskConstructors` |
| Component / Class / Hook Design | A | Нет прокси-геттеров и пустых заглушек; `watch` создаются строго в `onMounted` |
| Security | A | Нет опасных операций |
| Accessibility & ARIA | A | Слушатели и `inputAttrs` безопасно объединяются с сохранением внешних обработчиков |
| SSR & Isomorphism | A | Инициализация значения учитывает falsy `0` (`!isNull(value) && value !== ''`), нет DOM-вызовов в конструкторе |
| Memory Safety | A | `onMounted` предваряется `this.onUnmounted()`, все `watchStops` вызываются и очищаются |
| Bugs & Edge Cases | A (после исправления) | Исправлена материализация фиктивного `'0'` при смене `language`/`GeoRef` на пустом `number-format`/`currency` и сохранён одиночный минус `'-'` |
| Unit Tests | A | `Mask.unit.test.ts` + `Mask.test.ts` (добавлен регрессионный тест смены локали на пустом `number-format` и с одиночным `'-'`) (`462/462` тестов зелёные) |
| Project Rules | A | Двуязычный JSDoc, строгие типы, без сокращений и алиасов |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

### Fix 1 — `Mask.ts:433-441` (`P1`, Bugs & Edge Cases, без изменения задуманного контракта)
- **Причина:** При смене `GeoRef.getStandard()` или `props.language` наблюдатель вызывал `control.reset(this.i('value').getValueCache(), true)`. На пустом `number-format` / `currency` (`characterLength.is() === false`) `getValueCache()` возвращает `'0'` (или `'-0'` при введённом одном знаке минус), из-за чего `data.reset('0')` вставлял реальный символ `'0'` в `MaskCharacter.item`, включал класс `d1-mask--value`, превращал плейсхолдер `'0'` во введённую цифру и ломал следующий ввод цифры.
- **Изменение:**
```diff
-      watch([GeoRef.getStandard(), () => this.props.language], () => control.reset(this.i('value').getValueCache(), true))
+      watch([GeoRef.getStandard(), () => this.props.language], () => {
+        const isNumericEmpty = this.i('type').isCurrencyOrNumber()
+          && !this.i('characterLength').is()
+        const nextValue = isNumericEmpty
+          ? (this.i('format').isNegative() ? '-' : '')
+          : this.i('value').getValueCache()
+
+        control.reset(nextValue, true)
+      })
```
- **Верификация:** Добавлен тест в `Mask.test.ts` (`should preserve empty state and lone minus sign when switching language on number-format mask`). `npx vitest run` (`49/49` файлов, `462/462` тестов) и `eslint` пройдены с `0` ошибок.

### Fix 2 — `Mask.ts:372-380` & `Mask/style.scss:47-50, 130-133` (`P1` / `P3`, Bugs & Edge Cases, 2026-12-23)
- **Причина:** `{ placeholder: '' }` стоял после `this.props.inputAttrs ?? {}` и затирал пользовательский атрибут `placeholder` (например, `"Enter phone number"`). Кроме того, в `Mask/style.scss` внутри `&--value, &:focus-within` оставался избыточный блок `&:autofill` / `&:-webkit-autofill` без `!important`.
- **Изменение:**
```diff
     return mergeProps(
+      {
+        placeholder: ''
+      },
       this.props.inputAttrs ?? {},
       {
         type: 'text',
-        placeholder: '',
```
  В `Mask/style.scss` добавлен `&::placeholder { color: transparent !important; -webkit-text-fill-color: transparent !important; }` (чтобы нативный `placeholder` оставался в DOM для доступности, но не накладывался на маску) и удалён дублирующийся блок `&:autofill` / `&:-webkit-autofill` без `!important`.
- **Верификация:** Добавлен тест в `Mask.test.ts` (`placeholder` из `inputAttrs` сохраняется, дефолт `''`). Пройдены ESLint (`0`), `vue-tsc --noEmit` (`0`), `vitest` (`66/66`, `573/573`) и Chromium (`placeholder: "Enter phone number"`, `placeholderColor: "rgba(0, 0, 0, 0)"`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Замечаний нет.
