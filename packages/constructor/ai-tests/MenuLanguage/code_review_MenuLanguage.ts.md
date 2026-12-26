# Code Review: `MenuLanguage.ts` (`src/constructors/MenuLanguage/MenuLanguage.ts`)

- **Файл:** [MenuLanguage.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/MenuLanguage.ts)
- **Классы:** `MenuLanguageList` (наследник `MenuCountryList`), `MenuLanguage` (наследник `MenuCountry`)
- **Статус гейта:** **PASSED / FAST TRACK** — все найденные `P1`-дефекты устранены на месте, открытых `P0`–`P3` в самом файле нет.

## 1. Executive Summary & Quality Score

- **Оценка:** **A (74 → 100 / 100)** (до правок: 2 × `P1` `-26` → после автофиксов: `100/100`).
- **Сводка проверок:** Vitest (`MenuLanguage.unit.test.ts` `5/5`, `MenuLanguageList.test.ts` `7/7`, `MenuLanguage.test.ts` `2/2`, `MenuLanguage.ssr.test.ts` `2/2`) и ESLint — **`0` ошибок и `0` предупреждений** ✅.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистое наследование от `MenuCountryList` и `MenuCountry` без дублирования оркестрации. |
| Dependencies & Usages | A (100) | Согласована зависимость `list` с `MenuCountryList` (паритет фильтрации пустого списка); учтён латентный дефект в общем `MenuCountryList.ts:102` (передан в `shared_fixes_needed`). |
| Modernity vs Legacy | A (100) | Vue 3 `computed` вместо `toRef` для нормализации пустого массива, строгий TS без `any`. |
| Component / Class / Hook Design | A (100) | Канонический порядок параметров конструктора (`props`, `element`, `naming`, `components`, `slots`, `emits`, `constructors`). |
| Security | A (100) | Отсутствуют XSS, динамические `RegExp`, небезопасные DOM-операции и прототипные мутации. |
| Accessibility & ARIA | N/A | Делегируется в `MenuCountry` / `Menu` / `List`. |
| SSR & Isomorphism | A (100) | Нет обращений к `window`/`document` и глобального состояния; проверено в Node SSR (`MenuLanguage.ssr.test.ts`). |
| Memory Safety | A (100) | Используются только реактивные `computed` в захваченной `EffectScope`. |
| Bugs & Edge Cases | A (100) | Исправлена обработка `list: []` и защита от `{ list: undefined }` в `constructors`. |
| Unit Tests | A (100) | Добавлены тесты для `list: []`, реактивного перехода `['vi'] -> []`, `showPhoneCode: true` и `{ list: undefined }`. |
| Project Rules | A (100) | Двуязычный TSDoc, отсутствие `any` и сокращений, соблюдены правила `ai-memory.md` #9. |

## 2. Applied Immediate Fixes

### Фикс 1 — `P1` (`MenuLanguage.ts:1,26-34`): обработка `props.list = []` в `MenuLanguageList.initFlagList()`
- **Категория:** Bugs & Edge Cases / Parity with `MenuCountryList`
- **Обоснование:** `toRef(this.props, 'list')` передавал пустой массив `[]` напрямую в `GeoFlag.getNationalLanguage(...)`, из-за чего `GeoFlag.getCodes([])` возвращал `[]` (пустое меню без языков), нарушая паритет с `MenuCountryList.ts:204-212` (коммит `8ed4a032f`).
- **Diff:**
```diff
-import { toRef, type ComputedRef, type Ref } from 'vue'
+import { computed, type ComputedRef, type Ref } from 'vue'
...
   protected override initFlagList(): ComputedRef<GeoFlagNational[]> {
-    return this.flag().getNationalLanguage(toRef(this.props, 'list'))
+    return this.flag().getNationalLanguage(
+      computed(() => (
+        this.props.list && this.props.list.length > 0
+          ? this.props.list
+          : undefined
+      ))
+    )
   }
```
- **Тест:** `MenuLanguageList.test.ts` (`should return full language list when props.list is empty array and reactively switch between filtered and empty lists`) — ✅.

### Фикс 2 — `P1` (`MenuLanguage.ts:75-78`): защита `constructors.list` от явного `undefined`
- **Категория:** Bugs & Edge Cases / DI Safety
- **Обоснование:** `{ list: MenuLanguageList, ...constructors }` при передаче `{ list: undefined }` формировал объект `{ list: undefined }`. В `DesignLogicAbstract.getConstructor('list')` проверка `if (this.constructors?.[name])` оказывалась ложной и возвращала `MenuCountryList` (список стран вместо языков).
- **Diff:**
```diff
       {
-        list: MenuLanguageList,
-        ...constructors
+        ...constructors,
+        list: constructors?.list ?? MenuLanguageList
       }
```
- **Тест:** `MenuLanguage.unit.test.ts` (`should preserve MenuLanguageList when constructors override passes list as undefined`) — ✅.

## 3. Detailed Findings & Bugs

1. **✅ `P1` — `MenuLanguage.ts:26-34` — `list: []` рендерил пустой список языков.**
   - *Трасса:* `props = { list: [] }` → `toRef(this.props, 'list')` → `GeoFlag.getCodes([])` → `[] ?? Object.keys(GeoFlag.flags)` → `[]` вместо полного каталога языков (`MenuCountryList` возвращает полный список).
   - *Статус:* Исправлено на месте (`computed(...)`).
2. **✅ `P1` — `MenuLanguage.ts:75-78` — `{ list: undefined }` в `constructors` откатывал `list` на `MenuCountryList`.**
   - *Трасса:* `new MenuLanguage(..., { list: undefined })` → `{ list: MenuLanguageList, ...{ list: undefined } }` → `{ list: undefined }` → `DesignLogicAbstract.getConstructor('list')` → `this.constructorItems.list.item` (`MenuCountryList`).
   - *Статус:* Исправлено на месте (`list: constructors?.list ?? MenuLanguageList`).
3. **⚠️ `P2` (Deferred → `shared_fixes_needed`) — `MenuCountryList.ts:102` — `GeoPhone.getCodes(flag.value)` вместо `flag.countryCode`.**
   - *Влияние на `MenuLanguageList`:* в `MenuLanguage` поле `flag.value` хранит строчный код языка (`'vi'`, `'en'`, `'uk'`), а не ISO-код страны (`'VN'`, `'GB'`, `'UA'`). Сейчас 27 потенциальных коллизий (например, `vi`/`VI` → `+1-340`, `en`/`EN` → `+1`, `uk`/`UK` → `+44`) не проявляются только из-за регистрозависимости `GeoPhone.getCodes`.
   - *Статус:* Вне изолированной директории `MenuLanguage` — зафиксировано в `shared_fixes_needed`.
4. **ℹ️ `P3` — `MenuLanguage.ts:19` — `MenuLanguageList` размещён в одном файле с `MenuLanguage`.**
   - *Примечание:* класс состоит из единственного переопределённого метода (11 строк) и уже экспортируется из `MenuLanguage.ts` / `index.ts`; вынос в отдельный файл нецелесообразен, чтобы не создавать лишнюю фрагментацию и не ломать существующие импорты из `../MenuLanguage`.
