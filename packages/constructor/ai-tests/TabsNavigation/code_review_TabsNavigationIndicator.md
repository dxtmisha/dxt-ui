# Код-ревью: `TabsNavigationIndicator.ts`

**Путь:** `packages/constructor/src/constructors/TabsNavigation/TabsNavigationIndicator.ts`  
**Дата:** 2026-12-25  
**Статус:** Fast Track (0 `P0`, 0 `P1`)

---

## 1. Executive Summary & Quality Score

**Итоговая оценка:** **A — 100/100** *(после исправления: 97 -> 100; дополнительно учтён `bleed`-отступ в LTR/RTL)*

`TabsNavigationIndicator` расширяет `DesignLifecycleDelayAbstract`, вычисляет плавный слайд-переход активного индикатора по `getBoundingClientRect()` через CSS-переменные `--<design>-item-sys-left` / `--<design>-item-sys-width`, синхронизирует `actualItem` в `requestAnimationFrame`, учитывает направление `LTR`/`RTL` при начальном позиционировании прокрутки в `onMounted` (`getInitialScrollLeft`) и очищает временные стили через `INDICATOR_RESET_DELAY` (`384` мс), предотвращая утечки и гонки при размонтировании (`isUnmounted` + `stopAll()`).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | 10/10 | Управляет таймерами и кадрами через `DesignLifecycleDelayAbstract` |
| Dependencies & Usages | 10/10 | Использует `escapeAttributeValue`, `executeFunctionRef`, ленивый геттер `selected` |
| Modernity vs Legacy | 10/10 | `watch` размещён строго в `onMounted`, именованная константа `INDICATOR_RESET_DELAY` |
| Component / Class / Hook Design | 10/10 | Конструктор без побочных эффектов; `getItemClassName` синхронизирован с `TabItem/style.scss` |
| Security | 10/10 | `escapeAttributeValue` защищает CSS-селектор `[data-value="..."]` от кавычек/инъекций |
| Accessibility & ARIA | 10/10 | Анимация индикатора уважает `@media (prefers-reduced-motion: reduce)` в `TabItem/style.scss` |
| SSR & Isomorphism | 10/10 | Все DOM-вызовы (`scrollLeft`, `getBoundingClientRect`) и `watch` находятся строго в `onMounted` / `go` |
| Memory Safety | 10/10 | `stopAll()` + флаг `isUnmounted` в `onUnmounted` отменяют `rAF`, `timeout` и `watch` |
| Bugs & Edge Cases | 10/10 | Прерывание перехода в браузере и начальный `scrollLeft` в LTR/RTL работают корректно |
| Unit Tests | 10/10 | `TabsNavigationIndicator.test.ts` (8/8) с `vi.useFakeTimers()` и проверкой RTL/LTR `bleed`-отступа проходит без предупреждений |
| Project Rules | 10/10 | Двуязычный TSDoc EN/RU, соблюдён порядок членов класса |

---

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`TabsNavigationIndicator.ts:116-176` (`P2` / RTL & bleed scroll fix):** в `onMounted` вынесено вычисление `getInitialScrollLeft(element)` с использованием `isRtl(element)` из `@dxtmisha/functional` и `getComputedStyle(element)`. В RTL вычисляется `item.offsetLeft + item.offsetWidth + paddingRight - element.clientWidth`, в LTR — `item.offsetLeft - paddingLeft`, что согласует стартовую позицию прокрутки с CSS `scroll-padding-inline-start` и `scroll-snap-type: x mandatory` (`padding: 12px` при `--bleed`) и устраняет попадание `Boundary tabs` (`24px`) на порог snap `-12px`. Добавлены unit-тесты в `TabsNavigationIndicator.test.ts` (`8/8` тестов пройдено; перепроверено в Chromium, Firefox и WebKit на `320×568` и `1440×900`).

---

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Открытых дефектов (`P0`–`P3`) не осталось.
