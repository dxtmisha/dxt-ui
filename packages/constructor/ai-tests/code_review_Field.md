# Код-ревью сущности: `Field` (`packages/constructor/src/constructors/Field`)

- **Область:** полный аудит сущности `Field` — изменённые после записи `1b4653ddc` файлы ([code_review_FieldSize.md](./code_review_FieldSize.md), [code_review_FieldInclude.md](./code_review_FieldInclude.md)), неизменённые файлы (`FieldElement.ts`, `FieldIcons.ts`, `FieldSpace.ts`, `Field.ts`, `FieldDesign.tsx`), вспомогательные файлы (`style.scss`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`) и результаты живого браузерного прогона ([test-report.md](./Field/test-report.md)).
- **Тесты:** `vitest run packages/constructor/src/constructors/Field/` — **`9/9` файлов, `51/51` тестов passed** (`1.22s`).
- **ESLint:** `0` ошибок, `0` предупреждений.
- **TypeScript:** `vue-tsc -b packages/constructor` — `0` ошибок.

## 1. Executive Summary & Quality Score

- **Оценка сущности:** **90 / 100 (A)** (с учётом подтверждённых поведенческих/визуальных дефектов в `Field/style.scss`, `FieldDesign.tsx` и `EventClickInclude` + `<label>`).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чёткое разделение `Field` / `FieldDesign` / `FieldElement` / `FieldIcons` / `FieldSpace` / `FieldSize` / `FieldInclude` |
| Dependencies & Usages | A | Соблюдены границы слоёв; `FieldInclude.ts` очищен от приведения `as unknown as MouseEvent` |
| Modernity vs Legacy | A- | `border-inline-start/end`, `ui.paddingLeft/Right`, `ui.dirLeft()`; остались `gap`/`flex-shrink`/`text-overflow` доработки в `style.scss` |
| Component / Class / Hook Design | B+ | `Counter Top` игнорируется на не-`classic` стилях, а `<label>` вызывает двойной `click` при клике по `.d1-field__cancel` |
| Security | A | В браузере `TC-BND-001` проверен XSS-ввод (`<img src=x onerror=alert(1)>`, `<script>`) — экранируется, `img=0` |
| Accessibility & ARIA | A- | `aria-describedby` и `aria-invalid="true"` работают корректно (`TC-A11Y-001`); иконки внутри `<label>` имеют `aria-hidden="true"`, но попадают в DOM `innerText` |
| SSR & Isomorphism | A | `FieldSize.isRtl()` защищён `isDomRuntime()`, `Field.ssr.test.ts` — `4/4` passed |
| Memory Safety | A | `FieldSize` чистит watcher, `resize` и rAF в `onUnmounted()` |
| Bugs & Edge Cases | B | Подтверждены визуальные/UX-дефекты (`gap` в `__scoreboard__space`, зазор `Filled`, `Counter Top` вне `classic`, дублирующий `click` на `<label>`) |
| Unit Tests | A | `9/9` файлов, `51/51` тестов passed |
| Project Rules | A | `FieldInclude.ts` JSDoc исправлен; `FieldSize.ts` полностью соответствует правилам |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **[FieldInclude.ts:192-198](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Field/FieldInclude.ts#L192-L198)** — **`P2` (JSDoc)**: уточнено описание `onKeydown` (только клавиша `Enter`, без упоминания пробела). Подробности в [code_review_FieldInclude.md](./code_review_FieldInclude.md).
- Проверена регрессия **`6915ca5ee`**: RTL-выравнивание, верхние рамки/вырез `Outlined` и `Back` кнопка подтверждены в браузере (`TC-VIS-003` — **PASS**).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

1. **`P1` (поведение, требует решения) — [FieldDesign.tsx:356-377](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Field/FieldDesign.tsx#L356-L377) + [FieldElement.ts:99-101](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Field/FieldElement.ts#L99-L101): дублирующий `click` (`type: "click"`) при клике по `.d1-field__cancel` в не-`classic` режимах**
   - **Воспроизведение (`TC-INT-002`):** на `http://localhost:3001/component-field` нажать `×` на `Interactive Field` (`outlined`).
   - **Ожидаемое поведение:** одно событие `click`/`clickLite` с `type: "cancel"`.
   - **Фактическое поведение:** `interactiveValue` очищается до `""` (первый `click` с `type: "cancel"` проходит), но затем браузер синтезирует второй клик от `<label for="...">` на `<input>` (без `data-event-type`), который всплывает на `span.d1-field__body` и перезаписывает последнее событие на `clickLite` с `type: "click"`.
   - **Решение:** в `FieldDesign.renderBody()` или `EventClickInclude` останавливать всплытие / вызывать `preventDefault()` для `<label>` при кликах по интерактивным элементам `scoreboard` (например, `cancel`, `previous`, `next`).

2. **`P2` (не исправлялось автоматически — затрагивает макет/поведение `style.scss`) — [Field/style.scss:257-268](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Field/style.scss#L257-L268): отсутствует `gap: ui.v('??space')` в `&__body__scoreboard__space`**
   - **Эффект (`TC-VIS-001`):** `Price` отображается как `$ 199.00Tax incl.`, `Slots` как `Slot contentCAP` (`0px` зазор).
   - **Решение:** добавить `gap: ui.v('??space');` в `&__body__scoreboard__space`.

3. **`P2` — [Field/style.scss:253-272](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Field/style.scss#L253-L272): отсутствует `flex-shrink: 0` у `&__body__scoreboard__left` / `__right`**
   - **Эффект:** длинные `leading`-слоты в узких контейнерах (зафиксировано в `Input` `TC-VIS-001`) могут сжиматься и перекрывать текст ввода.

4. **`P2` — [Field/style.scss:456-461](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Field/style.scss#L456-L461): плотный вертикальный зазор между label и значением в `&--filled`**
   - **Эффект (`TC-VIS-001`, `TC-VIS-003`, `TC-INT-001`):** в размере `md` (`48px`) label `Filled` и значение `Filled value` почти соприкасаются (`0–1px`).

5. **`P2` — [Field.ts:116-142](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Field/Field.ts#L116-L142) + [FieldDesign.tsx:356-358](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Field/FieldDesign.tsx#L356-L358): `counterTop` скрывает нижний счётчик на не-`classic` стилях**
   - **Воспроизведение (`TC-INT-001`):** на `Interactive Field` (`filled` / `outlined`) включить `Counter Top`.
   - **Факт:** `fieldMessage` отключается (`!this.props.counterTop`), а `fieldLabel` (где должен быть верхний счётчик) рендерится только при `FieldElement.isClassic(this.props)` — счётчик `11 / 50` полностью исчезает.

6. **`P3` — [Field/style.scss:123-158](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Field/style.scss#L123-L158):** нет `text-overflow: ellipsis` на `&__body__input` (длинный placeholder обрезается жёстко).

7. **`P3` — [FieldDesign.tsx:365-377](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Field/FieldDesign.tsx#L365-L377):** на полях с иконками внутри `<label for="...">` текст иконок (`search`, `visibility`) присутствует в DOM `innerText` (хотя сами спаны имеют `aria-hidden="true"`).

## Повторный аудит 2026-12-23

**Оценка: A (92/100).** Открытых `P0` и `P1` нет.

### Исправлено
- `P1` [FieldSize](./code_review_FieldSize.md): отступы поля, смонтированного скрытым.
- `P1` [FieldArrowInclude](./code_review_FieldArrowInclude.md): выход значения степпера за `min`/`max`.
- `P2` `style.scss`: в `forced-colors` линия рамки перечёркивала подпись `outlined`; добавлено `border-top-width: 0` для выреза.
- Замечания прошлого аудита про двойной `click` при очистке и `flex-shrink` больше не воспроизводятся.

### Открыто
- Исправлено: `counterTop` действует только в `classic`.
- Исправлено: длинный placeholder обрезается многоточием.
- `P3`: стрелки в `readonly` выглядят активными.
- `P3`: значение и `caption` стоят без зазора (`199.00Tax incl.`).
- `P3`: в `filled` подпись и значение почти касаются.
- `P3`: в `forced-colors` `disabled` не отличается от обычного, у `tonal` нет границы.

### Проверки
`Field`, `classes/Field`, `Input`: `938/938`; ESLint и `vue-tsc` без ошибок; `constructor` и `d1` пересобраны.

**Правка после повторной проверки:** в `readonly` стрелки остаются на месте, но отключены (`FieldIcons`). Значки-маски в `disabled` теперь тоже приглушаются (`Image/style.scss`). Проверено в браузере, тест `FieldIcons.readonly.test.ts`.
