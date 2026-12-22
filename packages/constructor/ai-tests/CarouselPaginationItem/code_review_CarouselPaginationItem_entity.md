# Код-ревью сущности CarouselPaginationItem

## 1. Итог
**Оценка после исправлений: A- (91/100).** Все находки P1, P2 и P3 первого ревью (F, 58/100) исправлены. `styleToken.scss` руками не менялся: сгенерирован из `properties.json` командой `npm run ui -- --name <component>`.

Проверки: vitest 110/110 (`CarouselPagination*`), eslint без замечаний, `vue-tsc --noEmit -p tsconfig.app.json` без ошибок. В браузере проверены стили, скомпилированные из исходников и подставленные на демо-страницу; после сборки `constructor` и `d1` проверка повторена на `dist` — всё PASS.

## 2. Применённые исправления
| Находка | Исправление |
|---|---|
| P1 forced-colors | конструктор `style.scss`: `ButtonText` / `Highlight` / `GrayText` |
| P1 контраст | `background-opacity: {ref.opacity.52}`, выбранный `{sys.opacity.primary.high}` |
| P1 фокус | `outline-opacity: {sys.opacity.primary.high}`, `outline-offset: 2px` (только этот компонент) |
| P2 цель нажатия | `::after` расширяет зону до 24×24 px; `gap` в `CarouselPagination` — `{sys.spacing.md}` |
| P2 disabled | отдельные токены непрозрачности |
| P2 клавиатура вне родителя | стрелки/Home/End в демо, примечание в wiki (en, ru) |
| P3 index без value | `value`, `data-value`, `aria-label` берутся из `index` |
| P3 `href` на кнопке | атрибут не выводится |
| P3 readonly в ARIA | `aria-disabled="true"` |
| P3 `scale="none"` | `tabindex="-1"` |
| P3 reduced motion | `transition: none` |

## 3. Остаётся
Не дефект: при `to` выполняется переход без события `click` — это намеренное поведение `EventClickInclude`, закреплённое тестом.

Затрагивает другие компоненты и ждёт решения разработчика:
- Системный токен исправлен по запросу: рамки используют новый `--d1-sys-opacity-border` (.12), `--d1-sys-opacity-outline` (.72) остался только у колец фокуса; собственная `outline-opacity` компонента убрана. Собрано в `dist`.

Дополнительно исправлено: зона нажатия при `scale` `xs`/`sm` (обратный масштаб `::after`), отличие selected+disabled в forced-colors (контур), записи в `ai-review.md`, уточнение в wiki mdx. Stories проверок не требуют изменений. Всё собрано в `dist`.
