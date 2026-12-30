# Код-ревью: `MapMarkerDesign.tsx`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `96 -> 100 / 100` (**Grade: A**)

`MapMarkerDesign` — адаптер `DesignConstructorAbstract` для безрендерного компонента `MapMarker`. Делегирует логику оркестратору `MapMarker`, пробрасывает `expose` (`getId`) и возвращает пустой массив VNode (`[]`) без создания DOM-узлов.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Тонкий слой сборки поверх `MapMarker`, поддерживает DI `ItemConstructor` |
| Dependencies & Usages | 10/10 | Корректно типизирован через `MapMarkerComponents`, `MapMarkerEmits`, `MapMarkerExpose`, `MapMarkerSlots`, `MapMarkerClasses` |
| Modernity vs Legacy | 10/10 | Актуальный `DesignConstructorAbstract`, без устаревших `toBind`/`getRef` |
| Component / Class / Hook Design | 10/10 | Защищённые методы упорядочены по алфавиту (`initClasses`, `initExpose`, `initRender`, `initStyles`) |
| Security | N/A | Безрендерный компонент, не генерирует DOM |
| Accessibility & ARIA | N/A | Безрендерный компонент |
| SSR & Isomorphism | 10/10 | В Node SSR рендерит пустой фрагмент `'<!--[--><!--]-->'` без ошибок |
| Memory Safety | 10/10 | Очистка управляется `DesignConstructorAbstract` / `DesignLogicAbstract` |
| Bugs & Edge Cases | 10/10 | Системные метки `// :classes [!]` не нарушены |
| Unit Tests | 10/10 | Проверено в `MapMarker.test.ts` и `MapMarker.ssr.test.ts` |
| Project Rules | 10/10 | Без `any`, явные типы возврата, без сокращений, двуязычный TSDoc |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- **`packages/constructor/src/constructors/MapMarker/MapMarkerDesign.tsx:74-119`** | **Severity:** `P2` | **Category:** `Component / Class / Hook Design`
  - **Обоснование:** Защищённые методы `initClasses`, `initExpose`, `initRender`, `initStyles` упорядочены по алфавиту согласно стандарту `@dxtmisha/functional-basic` (аналогично `ButtonDesign`, `TabsDesign`); содержимое блока `// :classes [!]` не изменялось.
  - **Diff:**
    ```diff
    -  protected initExpose(): EXPOSE { ... }
    -  protected initClasses(): Partial<CLASSES> { ... }
    -  protected initStyles(): ConstrStyles { ... }
    -  protected initRender(): VNode[] { ... }
    +  protected initClasses(): Partial<CLASSES> { ... }
    +  protected initExpose(): EXPOSE { ... }
    +  protected initRender(): VNode[] { ... }
    +  protected initStyles(): ConstrStyles { ... }
    ```
  - **Проверка:** ESLint — 0 ошибок/предупреждений; Vitest (`MapMarker.test.ts`, `MapMarker.ssr.test.ts`) — 2/2 файла пройдено.

---

## 3. Подробные находки и дефекты (P0–P3)

Нерешённых дефектов `P0`–`P3` после автоисправлений не выявлено.
