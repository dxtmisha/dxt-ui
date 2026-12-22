# Код-ревью: `WindowElement.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowElement.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 100/100`)**

---

## 1. Резюме и оценка качества

**Оценка:** **A — 100 / 100**

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Фасад доступа к элементам (`main`, `control`, `body`, `bodyContext`) и единая проверка типа тела (`isMenuType`, `isStaticType`, `isTypeBodyMatch`) |
| Dependencies & Usages | A | Только `import type` (`Ref`, `WindowClassesData`, `WindowProps`), `isDomRuntime` |
| Modernity vs Legacy | A | Чистый TypeScript, статические `as const` таблицы токенов без аллокаций в `frame()` |
| Component / Class / Hook Design | A | Безопасное опциональное обращение `?.getBoundingClientRect()` и ограничение fallback `props.adaptive` только для собственного `getMain()` |
| Security | A | Безопасно |
| Accessibility & ARIA | N/A | DOM-аксессор |
| SSR & Isomorphism | A | Проверяет `isDomRuntime()` перед `getComputedStyle()` |
| Memory Safety | A | Хранит только ссылку `Ref` |
| Bugs & Edge Cases | A | Замечаний нет; чужие/дочерние элементы не наследуют `props.adaptive` текущего окна |
| Unit Tests | A | `WindowElement.test.ts` — `5/5` passed |
| Project Rules | A | `eslint` и `vue-tsc --noEmit` без ошибок, порядок методов (`is...` → `get...` → `protected is...`) соблюдён |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **`WindowElement.ts:1-213`** + **`Window.ts:130-136`** | `P2` (дедупликация) | Architecture & Modularity
  - **Обоснование:** В `WindowElement` через DI добавлен `props: Readonly<WindowProps>`, а проверки `--MENU--` / `--MENU-WINDOW--` / `--STATIC--` унифицированы в `isMenuType()`, `isStaticType()` и `protected isTypeBodyMatch()` с fallback на `props.adaptive` исключительно для `element === this.getMain()`.
  - **Результат тестов:** `WindowElement.test.ts` — `5/5` passed, `Window` — `24/24` (`199/199` passed).

---

## 3. Детальные находки и баги (`P0`–`P3`)

Замечаний нет.
