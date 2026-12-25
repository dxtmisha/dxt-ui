# Код-ревью: `ControlAbstract.ts`

Файл: [ControlAbstract.ts](../src/classes/ControlAbstract.ts)

## 1. Итог и оценка качества

**Оценка: A (99/100), до исправлений B (87/100)**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Замечаний нет |
| Зависимости и использование | A | `FrameAbstract` (проверен ранее, не менялся), `isMetaKey`/`isDomRuntime`/`isRtl` из общих пакетов. Единственный наследник: `CarouselPaginationFocus` |
| Современность (vs Legacy) | A | Замечаний нет |
| Дизайн сущности | A | Абстрактные `getIndex`/`getMin`/`getMax`/`getSelector`/`setIndex`, общая навигация в базе |
| Безопасность | A | Замечаний нет |
| Доступность и ARIA | A | Стрелки, `Home`, `End`, учёт RTL и IME; сочетания с модификаторами остаются браузеру |
| SSR и изоморфизм | A | Замечаний нет |
| Безопасность памяти | A | Отложенный кадр отменяется в `onUnmounted` (`FrameAbstract`) |
| Баги и граничные случаи | A | Замечаний нет |
| Unit-тесты | A | Добавлены три случая на модификаторы. `vitest`: 10/10 файлов, 124/124 тестов PASS; `eslint`: 0 ошибок; `vue-tsc --noEmit -p packages/constructor/tsconfig.app.json`: 0 ошибок |
| Правила проекта | A | Замечаний нет |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

### 2.1 `P1` (исправлено): сочетания с модификаторами перехватывались

[ControlAbstract.ts](../src/classes/ControlAbstract.ts), `onKeydown`. `Alt`/`Ctrl`/`Cmd` + стрелка, `Home`, `End` вызывали `preventDefault()` и переключали слайд. С фокусом на точке переставали работать «Назад»/«Вперёд» (`Alt`+`←`, `Cmd`+`←`). Другой клавиатурный обработчик проекта (`FocusDirectionInclude`) такие сочетания уже пропускает.

```diff
-import { type ConstrBind, isDomRuntime } from '@dxtmisha/functional'
+import { type ConstrBind, isDomRuntime, isMetaKey } from '@dxtmisha/functional'
...
+    // Shortcuts with a modifier, such as Alt + ArrowLeft for history, stay with the browser
     if (
       event.isComposing
+      || isMetaKey(event)
       || !this.isFocusable()
     ) {
```

Проверка: новые тесты падали до правки и проходят после; в Chromium, Firefox и WebKit `defaultPrevented` был `true`, стал `false`.

### 2.2 `P2` (исправлено): порядок методов

`first`/`last` перенесены перед `focus` (порядок групп по правилам проекта). Поведение не менялось.

## 3. Подробные находки (`P0`–`P3`)

- **P3** (не менялось): `ArrowUp`/`ArrowDown` перехватываются и у горизонтальной пагинации, поэтому с фокусом на точке страница стрелками не прокручивается. Паттерн вкладок WAI-ARIA для горизонтального списка использует только `←`/`→`. Это задокументировано тестами, поэтому решение остаётся за автором.
