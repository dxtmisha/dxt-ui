# Код-ревью: `FieldCounter.ts`

- **Файл**: [FieldCounter.ts](../../src/constructors/FieldCounter/FieldCounter.ts)
- **Сущность**: `FieldCounter` (логика счётчика и текст объявления)
- **Зависимости**: `applyTemplate`, `DesignLogicAbstract`, `isFilled`, `isNull`, `toNumber` (`@dxtmisha/functional`), `TextInclude` (`../../classes/TextInclude`)

## 1. Итог и оценка качества

- **Оценка**: **`A (99/100)` → `A (100/100)`** (после исправлений)
- **Вердикт**: Исправления внесены и покрыты тестами, открытых находок нет.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Только вычисления и тексты, разметка в `FieldCounterDesign`. |
| Dependencies & Usages | A | Импорты перечислены в шапке, циклов времени выполнения не найдено. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | Порог объявления настраивается `maxlengthOnce`, тексты берутся из `TextInclude`. |
| Security | A | Числа проходят `toNumber`; `template` задаёт разработчик (доверенный HTML по контракту пропа). |
| Accessibility & ARIA | A | `ariaText` даёт остаток или сообщение о превышении лимита. |
| SSR & Isomorphism | A | Не обращается к DOM. |
| Memory Safety | A | Подписок и таймеров нет. |
| Bugs & Edge Cases | A | Нечисловое значение даёт 0, без `maxlength` объявления нет. |
| Unit Tests | A | `FieldCounter.ssr.test.ts`, `FieldCounter.test.ts`, `FieldCounter.unit.test.ts`: 21/21. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

## 2. Применённые исправления

1. **`FieldCounter.ts:67` (`P3`, Bugs & Edge Cases)** — Согласование числа и слова. При остатке 1 выводилось `Remaining 1 characters`. Форму слова выбирает `TextInclude.getPlural()` (`GeoIntl.plural`), плейсхолдер `[left]` работает как раньше.

   ```diff
   @@ -64,3 +64,6 @@ export class FieldCounter extends DesignLogicAbstract<
                characterRemaining,
   -            { left: remaining }
   +            {
   +              left: remaining,
   +              count: this.i('text').getPlural(remaining, 'textCharacterWords') ?? remaining
   +            }
              )
   ```

   - **Тест**: `FieldCounter.test.ts`, пройдены. Коммит `c378f7cef`.

## 3. Подробные находки (`P0`–`P3`)

Открытых находок нет.
