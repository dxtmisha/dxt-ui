# Code review: NavigationPanel.ts

- **Файл:** `packages/constructor/src/constructors/NavigationPanel/NavigationPanel.ts`
- **Дата:** 2026-12-25

## 1. Резюме и оценка

Оркестратор собран по правилам проекта: зависимости объявлены в `constructorItems`, состояние и списки вынесены в отдельные классы. Есть только мелкие замечания.

**Оценка:** 97/100 (A) → после исправлений **97/100 (A)**.

| Категория | Статус | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | ✅ | Замечаний нет |
| Dependencies & Usages | ✅ | Замечаний нет |
| Modernity vs Legacy | ✅ | Замечаний нет |
| Component/Class/Hook Design | ✅ | Замечаний нет |
| Security | ✅ | Замечаний нет |
| Accessibility & ARIA | ⚠️ | См. 3.1 |
| SSR & Isomorphism | ✅ | Замечаний нет |
| Memory Safety | ✅ | Замечаний нет |
| Bugs & Edge Cases | ✅ | Замечаний нет |
| Unit Tests | ✅ | `NavigationPanel.test.ts`, `NavigationPanel.unit.test.ts` |
| Project Rules | ✅ | Замечаний нет |

## 2. Применённые исправления

Исправлений в этом файле не было.

## 3. Подробные находки

### 3.1. [P3] `aria-label` при `tag="div"`

Строки 248–252 (геттер `aria`). Если передать `tag="div"`, `aria-label` окажется на элементе без роли, что ARIA запрещает. Воспроизведение: `tag: "div"` → `<div aria-label="Navigation">`. Не исправлено: меняет поведение свойства `tag`.

### 3.2. [P3] Тип корневого элемента

Строка 77: `HTMLDivElement`, хотя по умолчанию тег `nav`. На работу не влияет.

### 3.3. [P3] Шаблонный JSDoc

Строка 211: «input element / элемент ввода» — речь о корневом элементе панели.
