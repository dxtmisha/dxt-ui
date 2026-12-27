# Code Review: `TableVirtualScrollAnchor.ts`

- **Файл:** [TableVirtualScrollAnchor.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableVirtualScrollAnchor.ts)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-27, повторное ревью (ревизия `a449c7d51` + незакоммиченные изменения)
- **Статус:** **PASS**
- **Повторное ревью:** файл перечитан целиком; найден и исправлен один дефект `P2` (анимация компенсации прокрутки).

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A — `96 → 100 / 100`**
- Проверены захват и восстановление якоря, учёт липкой шапки и строк.
- Проверки повторного прогона: Vitest `src/constructors/Table/` — `18` файлов, `156/156` ✅ (вместе с наследниками по маске `src/constructors/Table` — `51` файл, `377/377` ✅); ESLint — `0` замечаний; `vue-tsc --noEmit -p tsconfig.app.json` — `0` ошибок; `vite build` — успешно.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Одна ответственность, зависимости приходят из мастер-класса `Table`. |
| Dependencies & Usages | A | Соседи подключаются ленивыми геттерами; циклов в рантайме не обнаружено. |
| Modernity vs Legacy | A | Vue 3 / TS 5, без легаси-веток. |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён, двуязычный TSDoc. |
| Security | A | Нет `v-html`/`innerHTML`, динамических регулярных выражений и записи по внешним ключам. |
| Accessibility & ARIA | N/A | Класс не формирует разметку и ARIA. |
| SSR & Isomorphism | A | `isDomRuntime()` в `capture`/`restore`/`getOccludedTop`. |
| Memory Safety | A | Подписок и ссылок, требующих отдельной очистки, нет. |
| Bugs & Edge Cases | A | Липкие строки не выбираются якорем; дрейф меньше 1px игнорируется. |
| Unit Tests | A | `TableVirtualScrollAnchor.test.ts` 3, сценарии дрейфа — также в `TableVirtual.test.ts`. |
| Project Rules | A | Без `any` и сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`restore`, строки ~225-231 — `P2` (Bug, Modernity):** `window.scrollBy(0, drift)` и `scrollTop += drift` следуют CSS `scroll-behavior`. При `scroll-behavior: smooth` компенсация анимировалась: строки съезжали и плавно возвращались (воспроизведено в Chrome, позиция строки `705 → 741 → 720 → 688px` примерно за `200 мс`). Теперь компенсация мгновенная в любом контейнере.

```diff
-      if (isWindow(scroller)) {
-        window.scrollBy(0, drift)
-      } else {
-        scroller.scrollTop += drift
-      }
+      scroller.scrollBy({ top: drift, behavior: 'instant' })
```

Ожидания в `TableVirtualScrollAnchor.test.ts` и `TableVirtual.test.ts` обновлены (в jsdom нет `Element.scrollBy`, в тесте он заглушен). Проверено после пересборки: Chrome и Firefox — режим `smooth` неотличим от `auto`; iOS Safari с отключённым `overflow-anchor` — `6` компенсаций до `222px`, смещение строк `0px`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Открытых находок нет. Наблюдение: Safari на iOS 27 поддерживает `overflow-anchor`, поэтому компенсация там нужна только при его отключении или в более старых версиях.
