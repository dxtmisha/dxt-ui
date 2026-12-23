# Код-ревью: `EventClickInclude` после слияния с `main`

Файл: `src/classes/EventClickInclude.ts`.

## 1. Оценка

**A (96 → 98)**

| Категория | Оценка |
| --- | --- |
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | A |
| SSR & Isomorphism | A |
| Memory Safety | N/A |
| Bugs & Edge Cases | A- |
| Unit Tests | A |
| Project Rules | A |

## 2. Исправления

**[P2]** `onClick` повторял проверку «ссылка заблокирована», хотя для неё есть `isLinkBlocked()`.

```diff
-        && !this.isEnabled()
-        && Boolean(this.props?.href || this.props?.to)
+        && this.isLinkBlocked()
```

Слияние `onKeydown`: сохранены обе проверки, вложенный элемент управления (`isTargetControl`) и своя ссылка только у активного компонента (`isEnabled() && isTargetHref`).

## 3. Замечания

- **[P3]** Клик средней кнопкой мыши по `Cell` со ссылкой в `readonly` или `loading` открывает её в новой вкладке: `href` остаётся в разметке, а событие `auxclick` не отменяется. `Button` в этих состояниях убирает `href`, поэтому у него этого нет.
