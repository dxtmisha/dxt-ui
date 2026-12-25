# Код-ревью: `TooltipOpen.ts`

- **Файл**: [TooltipOpen.ts](../../src/constructors/Tooltip/TooltipOpen.ts)

## 1. Итог и оценка качества

- **Оценка**: регресс: `B (88/100)` → `A (100/100)`
- **Вердикт**: Подсказка закрывается по `Escape`, нажатию вне и прокрутке вложенного блока.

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

Регресс:

| Приоритет | Что исправлено |
| --- | --- |
| P2 | Каждое событие прокрутки заново запускало задержку 48 мс: при непрерывной прокрутке подсказка стояла на месте, пока кнопка уезжала. Для прокрутки страницы так было и раньше |

Строки `TooltipOpen.ts:247`, `TooltipOpen.ts:346`. Категория: Bugs & Edge Cases. Тест «close while the container is still being scrolled» падал до исправления, после — проходит.

```diff
+      } else {
+        this.flashClose = Boolean(flash)
         this.startTimeout(() => {
 ...
   protected readonly onScroll = (): void => {
-    this.toggle(false, true).then()
+    if (!this.flashClose || !this.hasTimeout(TIMEOUT_CLOSE_NAME)) {
+      this.toggle(false, true).then()
+    }
   }
```

Ранее в этой задаче:

Из прошлого прогона: подсказка застревала невидимой (P1), пропадало автоскрытие (P2), невидимая подсказка после `disabled` (P2).

| Приоритет | Что исправлено |
| --- | --- |
| P2 | iOS: тап по пустому месту не закрывал (слушатель `pointerdown` на `window`) |
| P2 | Прокрутка контейнера кнопки не закрывала (слушатель `scroll` с `capture`) |
| P1 | `Escape` для открытой подсказки без фокуса на кнопке; уже закрывающаяся клавишу не перехватывает |

Подсказку, открытую свойством `open`, нажатие вне не закрывает: иначе внешняя кнопка-переключатель открывала бы её заново. [TooltipOpen.ts](../../src/constructors/Tooltip/TooltipOpen.ts)

## 3. Замечания

Открытых замечаний нет.

`P3` «`tooltip: false` без `true`» исправлен: событие отправляется, только когда меняется сообщённое состояние. Заодно не повторяется `true`, если подсказку открыли заново во время закрытия. Следствие: если открытую через `open` подсказку закрыли до показа (возможно при большом `delay`), `false` не придёт.
