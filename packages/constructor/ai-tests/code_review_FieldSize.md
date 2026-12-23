# Код-ревью: `FieldSize`

Файл: `src/constructors/Field/FieldSize.ts`. Дата: 2026-12-23.

## 1. Оценка

**A (87 → 98)**

| Категория | Оценка |
| --- | --- |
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

## 2. Исправления

**`P1` без изменения задуманного поведения**: поле, смонтированное скрытым (`v-show`, вкладка), после показа имело отступы `0px`, и текст налезал на префикс до изменения размера окна.

```diff
+    this.initResizeObserver()
     this.update()
...
+    this.disconnectResizeObserver()
```

Добавлены `ResizeObserver` на корневой элемент поля и тест. В браузере после показа: начало текста `204px`, конец префикса `196px`.

## 3. Замечания

- **[P3]** Пока поле скрыто, `update()` повторяет кадры до лимита `128` (по коду, не измерялось).
