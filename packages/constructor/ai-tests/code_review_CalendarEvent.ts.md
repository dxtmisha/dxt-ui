# Код-ревью: `CalendarEvent.ts`

## 1. Резюме и оценка качества

- **Файл:** [CalendarEvent.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarEvent/CalendarEvent.ts)
- **Оценка:** **A · 88 → 98 / 100** (после автоматических исправлений `P2` и не поведенческого A11Y-бага `P1`)
- **Статус:** Fast Track (0 нерешённых `P0`/`P1`)

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Наследует `DesignLogicAbstract`, ленивые `constructorItems` с `canCreate` (`DescriptionInclude`, `EnabledInclude`, `IconInclude`, `LabelInclude`, `RippleInclude`) |
| Зависимости и использование | A | Переиспользует все штатные классы (`LabelInclude`, `DescriptionInclude`, `EnabledInclude`, `AriaStaticInclude`, `IconInclude`, `RippleInclude`) |
| Современность | A | Строгая типизация, без legacy-обёрток и лишних `computed()` |
| Проектирование класса | A | Порядок членов и методов приведён в соответствие со стандартом (`get` → `is*` → прочие), удалён лишний `hasIcon()` |
| Безопасность | A | Нет инъекций HTML/XSS, неактивные `<a>` блокируются через `event.preventDefault()` |
| Доступность и ARIA | A | Все ARIA через `AriaStaticInclude`; добавлены `role="button"`, `tabindex="0"` и клавиатурная активация `Enter`/`Space` (с защитой `event.isComposing`) для `tag="div"` |
| SSR и изоморфизм | A | Нет обращений к `window`/`document` |
| Безопасность памяти | A | Нет таймеров, слушателей и подписок вне Vue |
| Ошибки и граничные случаи | A | Корректная блокировка кликов и навигации в `disabled`/`readonly` |
| Unit-тесты | A | Покрыты рендер, `description`/`#description`, клавиатура `div` + IME, блокировка `disabled` `<a>` и SSR |
| Правила проекта | A | Соответствует `ai-prompt.md` и `constructor-architecture-and-scaffolding.md` |

## 2. Применённые автоматические исправления (`P2` и `P1` без смены логики)

1. **`CalendarEvent.ts:144-164, 217-230` (`P1` — Доступность WCAG 2.1.1):**
   - Для `tag="div"` добавлены `role="button"` (через `AriaStaticInclude.role('button')`), `tabindex: this.isInteractive() ? 0 : undefined` и обработчик `onKeydown` (`Enter` / `Space` с игнорированием `event.isComposing`).
   - Проверено новым unit-тестом в `CalendarEvent.test.ts` (пройден).
2. **`CalendarEvent.ts:207-214` (`P1` — Баг навигации неактивной ссылки):**
   - В `onClick` при `!this.isInteractive()` добавлен `event.preventDefault()`, чтобы отключённый/readonly `<a href="...">` не выполнял переход.
   - Проверено новым unit-тестом в `CalendarEvent.test.ts` (пройден).
3. **`CalendarEvent.ts:173-204` (`P2` — Правила архитектуры и порядок методов):**
   - Удалён избыточный метод-обёртка `hasIcon()` — `isDot()` вызывает `IconInclude.is(this.props)` напрямую; соблюдён строгий порядок методов (`get` → `is*` → обработчики).

## 3. Подробные замечания (`P0`–`P3`)

Нерешённых замечаний `P0`–`P2` нет.
