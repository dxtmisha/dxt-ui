# Код-ревью: `Result.ts`

Файл: [Result.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/Result.ts)

## 1. Итоговая сводка и оценка качества

**Оценка:** **84 → 99 / 100 (Grade A)** после применения немедленных исправлений (`1` неповеденческий `P1`, `2` `P2`) и добавления полного набора юнит-/SSR-тестов.
**Статус гейта финализации:** **Без блокеров (Fast Track — `0` P0, `0` нерешённых P1, `0` P2)**

Все ранее замороженные дефекты (коллизия `#default`/`#label` в `LabelInclude` с `alternativeSlots = true` и изолированным `getLabelSlots()`, проброс всех пропсов `IconPropsInclude`, динамический `align` при `actionsSecondary`, поэлементный `SkeletonInclude`, live-region ARIA `role`/`aria-live`/`aria-atomic`/`aria-labelledby`/`aria-describedby`) подтверждены исправленными. В ходе свежего пост-фикс аудита обнаружен и на месте исправлен неповеденческий `P1`-баг потери `isSkeleton: true` на кнопках действий при передаче `actionsAttrs.buttonAttrs` / `buttonSecondaryAttrs` (перезапись при поверхностном `mergeProps(extra, propsAttrs)` в `ComponentIncludeAbstract.toBinds()`), а также улучшена типизация `getLabelSlots()` (`LabelAlternativeSlots | undefined`) и устранён лишний `mergeProps` на иконке вне режима скелетона.

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чистый оркестратор `DesignLogicAbstract`, алфавитные `ResultConstructors` и `constructorItems`, строгий DI и `canCreate` |
| Dependencies & Usages | A | Алфавитные импорты, нулевые циклические зависимости, корректная интеграция `ActionsInclude`, `IconInclude`, `ImageInclude`, `LabelInclude`, `DescriptionInclude`, `SkeletonInclude` |
| Modernity vs Legacy | A | Современные паттерны `DesignLogicAbstract`, `callInstance`, `mergeProps`, отсутствие устаревших хелперов |
| Component / Class / Hook Design | A | Строгий порядок членов (`protected readonly` → `get` → `has*` → `get*` → `protected get*`), без proxy-геттеров и пустых заглушек |
| Security | A | Нет сырого HTML, динамических RegExp, `eval` или небезопасных ссылок |
| Accessibility & ARIA | A | `role="alert"` + `aria-live="assertive"` для `error`, `role="status"` + `aria-live="polite"` для `success`/`warning`/`info`/`empty`, `aria-atomic="true"`, точные `aria-labelledby`/`aria-describedby` без захвата `#default` |
| SSR & Isomorphism | A | Полностью изоморфен; проверен в Node-среде (`typeof window === 'undefined'`) с `effectScope()` и `ServerStorage` |
| Memory Safety | A | Нет DOM-слушателей, таймеров, observers или глобального состояния; ленивые инстансы управляются `DesignLogicAbstract` |
| Bugs & Edge Cases | A | Исправлена потеря `isSkeleton` при пользовательском `actionsAttrs.buttonAttrs`; проверены `0`, пустые строки, `File`, `actionsHide`, `actionsAttrs.listSecondary` |
| Unit Tests | A | Покрыт [Result.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/__tests__/Result.unit.test.ts) (22 теста) и [Result.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/__tests__/Result.ssr.test.ts) (2 теста) |
| Project Rules | A | Ноль `any`, ноль сокращений, явные типы возврата, двуязычный TSDoc (`EN / RU`), чистый ESLint |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **[Result.ts:57-70, 245-268](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/Result.ts#L57-L70)** — **`P1` (неповеденческий баг)** (`Bugs & Edge Cases`)
   - **Причина:** `ComponentIncludeAbstract.toBinds()` выполняет поверхностное слияние `mergeProps(extra, propsAttrs)`. Когда `isSkeleton: true` передавал `buttonAttrs: { ...this.props.actionsAttrs?.buttonAttrs, isSkeleton: true }` через `extra`, последующий аргумент `propsAttrs` (`this.props.actionsAttrs`) полностью перезаписывал ключи `buttonAttrs` и `buttonSecondaryAttrs`, молча сбрасывая `isSkeleton: true` на кнопках действий при наличии `actionsAttrs.buttonAttrs`. Передача `() => this.getActionsProps()` первым аргументом `ActionsInclude` (документированный контракт `ComponentIncludeProps`) сохраняет и пользовательские `buttonAttrs`/`buttonSecondaryAttrs`/`align`, и `isSkeleton: true`.
   - **Diff:**
     ```diff
         actions: {
           item: ActionsInclude,
           canCreate: () => ActionsInclude.is(this.props),
           parameters: () => [
     -       this.props,
     +       () => this.getActionsProps(),
             this.naming,
             this.components,
             () => ({
               align: ActionsInclude.isSecondary(this.props)
                 ? 'right'
     -           : 'center',
     -         ...(this.props.isSkeleton
     -           ? {
     -               buttonAttrs: { ...this.props.actionsAttrs?.buttonAttrs, isSkeleton: true },
     -               buttonSecondaryAttrs: { ...this.props.actionsAttrs?.buttonSecondaryAttrs, isSkeleton: true }
     -             }
     -           : {})
     +           : 'center'
             }),
             undefined,
             this.emits
           ]
         },
     ```
   - **Проверка:** Подтверждено тестами `Result.unit.test.ts`, `Result.test.ts` и `Result.ssr.test.ts` (`45/45` passed, `eslint` `0` ошибок).

2. **[Result.ts:86-94](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/Result.ts#L86-L94)** — **`P2`** (`Light Optimization`)
   - **Причина:** При `isSkeleton === false` для `iconAttrs` на каждом рендере вызывался `mergeProps(this.props.iconAttrs ?? {}, { class: {} })`, создавая лишний объект `{ class: '' }`. Теперь `mergeProps` и `getSkeletonClass('classBackground')` вызываются только при `this.props.isSkeleton`.
   - **Diff:**
     ```diff
               icon: this.getStatusIcon(),
     -         iconAttrs: mergeProps(
     -           this.props.iconAttrs ?? {},
     -           {
     -             class: this.getSkeletonClass('classBackground')
     -           }
     -         ),
     +         iconAttrs: this.props.isSkeleton
     +           ? mergeProps(
     +               this.props.iconAttrs ?? {},
     +               {
     +                 class: this.getSkeletonClass('classBackground')
     +               }
     +             )
     +           : this.props.iconAttrs,
     ```
   - **Проверка:** `Result.unit.test.ts` и `Result.test.ts` — `100%` pass.

3. **[Result.ts:20, 276-278](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/Result.ts#L276-L278)** — **`P2`** (`Typing Ergonomics`)
   - **Причина:** Метод `protected getLabelSlots()` возвращал слишком общий `Record<string, unknown> | undefined` вместо точного контракта `LabelAlternativeSlots | undefined`, ожидаемого `LabelInclude.is()`.
   - **Diff:**
     ```diff
     -  protected getLabelSlots(): Record<string, unknown> | undefined {
     +  protected getLabelSlots(): LabelAlternativeSlots | undefined {
     ```
   - **Проверка:** `eslint` и `vitest` — `0` ошибок.

## 3. Подробные замечания и ошибки (P0–P3)

Нерешённых замечаний `P0`–`P2` нет.

- **`P3` — Возможная настройка `role` / `ariaLive` для статичных экранов `status="empty"`** ([Result.ts:152-165](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/Result.ts#L152-L165))
  - **Описание:** По умолчанию все статусы кроме `error` получают `role="status"` + `aria-live="polite"`. При желании в будущем можно расширить `ResultPropsBasic` интерфейсами `AriaRolePropsInclude` / `AriaLivePropsInclude` (как в `Alert`), чтобы позволить отключать live-озвучивание на статичных empty-экранах при первичной загрузке.

## 4. Исправление после ревью `Hero` (2027-01-02)

- **`P2` (исправлено)**: в режиме скелетона общие `buttonAttrs` / `buttonSecondaryAttrs` заменяли значения по умолчанию дизайн-компонента, и вторичная кнопка `D1Result` становилась залитой. `isSkeleton` ставится на элементы списков через `ActionsInclude.getSkeletonProps`. Описание прежнего исправления выше про слияние `buttonAttrs` устарело.
- **`P3` (исправлено)**: обёртка слота, который ничего не вывел (`subtitle`, `image`, `icon`, `actions`, слот по умолчанию), занимала место (`style.scss`, `:empty`).
- **Не менялись** три замечания `P3`, это решения, а не ошибки: настройка `role` / `aria-live` (новый публичный API), `aria-hidden` у слота `#icon` (иконка декоративна, для значимой графики есть `#image`), `ResultInclude.is` без `resultAttrs` (общее поведение всех `*Include`).
- **Проверка**: тесты `Actions`, `Hero`, `Result` — 149 из 149, story-тесты `Hero` и `Result` — 11 из 11, axe на `/component-result` без нарушений, контраст не ниже 6.28.
