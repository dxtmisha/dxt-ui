# Code review: SidebarAdaptive.ts

- **Файл:** `packages/constructor/src/constructors/Sidebar/SidebarAdaptive.ts`
- **Дата:** 2026-12-26

## 1. Резюме и оценка

Читает CSS-переменную темы и решает, постоянная ли панель.

**Оценка:** **88/100 (B) → 100/100 (A)**

| Категория | Статус | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | ✅ | Замечаний нет |
| Dependencies & Usages | ✅ | Замечаний нет |
| Modernity vs Legacy | ✅ | Замечаний нет |
| Component/Class/Hook Design | ✅ | Замечаний нет |
| Security | ✅ | Замечаний нет |
| Accessibility & ARIA | ✅ | Замечаний нет |
| SSR & Isomorphism | ✅ | Замечаний нет |
| Memory Safety | ✅ | Подписки снимаются при размонтировании |
| Bugs & Edge Cases | ✅ | Исправлено |
| Unit Tests | ✅ | `SidebarAdaptive.test.ts` |
| Project Rules | ✅ | Замечаний нет |

## 2. Применённые исправления

### P1 — изменение контейнера не отслеживалось

- **Воспроизведение:** `container="staticSm"`, контейнер сужается с 800px до 500px без изменения окна, затем `open=true`. Стили показывают панель поверх страницы, а `isStatic()` остаётся `true`: нет `role="dialog"`, захвата фокуса и Escape.
- **Исправление:** в режиме `container` родитель панели отслеживается через общий `ResizeObserverInstance`; подписка снимается при выключении режима и размонтировании.

```diff
+    this.observeContainer()
     this.update()
```

Проверено: тест `reads the screen again when only the container changes`, `TC-RSP-004` в Chromium, Firefox, WebKit.

## 3. Замечания

Открытых замечаний нет.
