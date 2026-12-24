# Код-ревью: `MaskDesign.tsx`

## 1. Резюме и оценка качества

- **Файл**: [MaskDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskDesign.tsx) (`249` строк)
- **Тесты**: [MaskDesign.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskDesign.test.ts) (`6` тестов), [Mask.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.test.ts) (`24` теста), [Mask.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.ssr.test.ts) (`5` тестов) — все **`35` тестов пройдены**.
- **Итоговая оценка**: **`99 / 100 (Оценка: A, Fast Track)`**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Тонкий адаптер рендера поверх `DesignConstructorAbstract`, делегирующий логику в `Mask` и декомпозированный на стрелочные методы `renderData`, `renderInput`, `renderView`. |
| Dependencies & Usages | A | Использует только `vue`, `@dxtmisha/functional`, `AriaStaticInclude` и локальные контракты `Mask`. |
| Modernity vs Legacy | A | Использует `mergeProps`, `AriaStaticInclude.hidden()`, нормализацию непарных суррогатов UTF-16 (`LONE_SURROGATE_PATTERN`) для детерминированной UTF-8 SSR-гидратации. |
| Component / Class / Hook Design | A | Публичные `render*` и protected `init*`/`toText` отсортированы по алфавиту; маркеры `// :classes [!]` не нарушены. |
| Security | A | Символы передаются через текстовые дочерние узлы Vue без `innerHTML`/`v-html`; HTML-пейлоады экранируются в DOM и SSR. |
| Accessibility & ARIA | A | Визуальный слой `.d1-mask__character` скрыт от скринридеров через `...AriaStaticInclude.hidden()`, нативный `<input>` сохраняет интерактивность и `ref: this.element`. |
| SSR & Isomorphism | A | Детерминированный вывод в Node (`Mask.ssr.test.ts`), замена одиночных суррогатов на `\uFFFD`. |
| Memory Safety | A | Не регистрирует собственных слушателей, подписок или таймеров. |
| Bugs & Edge Cases | A | Пропускает `name` и `form` исключительно в скрытый `<input type="hidden">`, исключая дублирование в видимом `<input type="text">`. |
| Unit Tests | A | `MaskDesign.test.ts` (`6/6`), `Mask.test.ts` (`24/24`) и `Mask.ssr.test.ts` (`5/5`) с `./testWarnings`. |
| Project Rules | A | Без `any`, без сокращений, двуязычный JSDoc, корректное использование `mergeProps`. |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

Автоматические исправления не требовались.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

- **P0 / P1 / P2**: не обнаружены.

### Примечание по `<input type="hidden">` без `disabled` (`MaskDesign.tsx:86-99`) — намеренное решение разработчика (`#1`)

- **Где**: [MaskDesign.tsx#L86-L99](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskDesign.tsx#L86-L99)
- **Статус**: Нейтральное примечание (не является дефектом `P1`/`P2`) — отсутствие `disabled` на скрытом `<input type="hidden">` сохранено намеренно по решению разработчика (значение должно отправляться в форме даже при визуальном отключении видимого ввода).

### `P3` — Заметка о явной проверке в `MaskDesign.test.ts`

- **Где**: [MaskDesign.test.ts:149-171](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskDesign.test.ts#L149-L171)
- При желании можно закрепить в тесте контракт намеренного отсутствия `disabled` на `<input type="hidden">` при `inputAttrs.disabled = true` (для предотвращения случайного регресса).
