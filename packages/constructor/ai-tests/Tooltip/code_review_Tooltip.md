# Код-ревью: `Tooltip.ts`

- **Файл**: [Tooltip.ts](../../src/constructors/Tooltip/Tooltip.ts)

## 1. Итог и оценка качества

- **Оценка**: **`C (79/100)` → `A (98/100)`**
- **Вердикт**: Открытые `P1` и `P2` закрыты по решению разработчика.

| Категория | Оценка |
| --- | :---: |
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | A |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

## 2. Применённые исправления

| Приоритет | Что исправлено |
| --- | --- |
| P1 | `bindsControl` отдаёт `onFocusin`, `onFocusout`, `onKeydown` |
| P2 | `aria-describedby` и `aria-controls` ставятся, только пока подсказка отрисована; `interactive` тоже получает описание |

```diff
+    const idItem = status.isShow() ? classesData.getIdItem() : undefined
...
+        ...AriaStaticInclude.controls(idItem),
+        ...AriaStaticInclude.describedby(idItem)
```

Добавлена зависимость `tabIndex` (`TabIndexInclude`) для поиска фокусируемых элементов внутри подсказки. [Tooltip.ts](../../src/constructors/Tooltip/Tooltip.ts)

## 3. Замечания

Открытых замечаний нет.

Ограничение: описание появляется после открытия по фокусу. Скринридер в режиме чтения (без перемещения фокуса) его не увидит. Озвучка на слух не проверялась, только дерево доступности Chromium.
