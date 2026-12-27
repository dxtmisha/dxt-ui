# Код-ревью: `CarouselDrag.ts`

**Файл:** [CarouselDrag.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Carousel/CarouselDrag.ts)
**Дата ревью:** 2026-12-27

## 1. Итоговая оценка и сводка

**Оценка:** `85 -> 100 / 100` (**Grade A**) — после исправления `P1` бага с залипанием `suppressClick` при отпускании указателя за пределами дорожки и `P2` упорядочивания `protected`-методов.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Чистый подкласс `DesignLifecycleAbstract`, отвечает исключительно за desktop mouse drag-to-scroll. |
| Dependencies & Usages | 10/10 | Использует `EventItem` и `DesignLifecycleAbstract` из `@dxtmisha/functional`, без циклических импортов. |
| Modernity vs Legacy | 10/10 | Нативный Pointer Events API + отмена HTML5 `dragstart` без legacy-хаков. |
| Component / Class / Hook Design | 10/10 | Члены класса и `protected`-методы строго упорядочены (`is*` → `reset*` → алфавитный порядок). |
| Security | 10/10 | Нет инъекций, `INTERACTIVE_SELECTOR` статичен и аннотирован `/* #__PURE__ */`. |
| Accessibility & ARIA | 10/10 | Touch-жесты не перехватываются, вложенные интерактивные элементы (`button`, `a[href]`, `input` и др.) не блокируются. |
| SSR & Isomorphism | 10/10 | Все DOM-слушатели подключаются строго внутри `onMounted`, в SSR нет обращений к `window`. |
| Memory Safety | 10/10 | Все слушатели (`pointermove`, `pointerup`, `pointercancel`, `lostpointercapture`, `blur`) и `suppressClickTimer` гарантированно очищаются при завершении жеста и в `onUnmounted`. |
| Bugs & Edge Cases | 10/10 | Исправлен `P1` баг с потерей первого клика по CTA-кнопке после drag с отпусканием вне дорожки; предотвращён нативный браузерный ghost-drag по `<img>`. |
| Unit Tests | 10/10 | `CarouselDrag.test.ts` — 7/7 тестов (горизонтальный/вертикальный drag, порог, touch/interactive guard, `pointercancel`/`lostpointercapture`/`blur`, защита от `dragstart`/`<img>`, регрессия отпускания вне дорожки). |
| Project Rules | 10/10 | Без сокращений, `/* #__PURE__ */`, двуязычный TSDoc, без `any`. |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

1. **`CarouselDrag.ts:44-273` (`P1`, Bugs & Edge Cases — без изменения контракта API):**
   - **Проблема:** после завершения drag (когда `suppressClick = true`), если пользователь отпускал кнопку мыши **за пределами дорожки**, браузер не генерировал синтетический `click` внутри `track`. Флаг `suppressClick` оставался `true`. При следующем клике по интерактивной CTA-кнопке внутри слайда `onPointerDown` выходил досрочно по `isInteractiveTarget(...)` до сброса `suppressClick`, после чего `onClickCapture` в фазе capture съедал клик пользователя (`preventDefault()` + `stopPropagation()`).
   - **Исправление:** добавлен управляемый `clearSuppressClick()` (вызывается в начале `onPointerDown` до проверки `isInteractiveTarget`, в `onClickCapture` и в `onUnmounted`) и `scheduleSuppressClickReset()` (сбрасывает `suppressClick` на следующем макротаске после `onPointerUp`/`onWindowBlur` при `wasDragging`, сохраняя подавление немедленного синтетического `click`).
   - **Проверка:** добавлен регрессионный тест в [CarouselDrag.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Carousel/__tests__/CarouselDrag.test.ts) — все 7/7 тестов PASS.
2. **`CarouselDrag.ts:95-273` (`P2`, Project Rules / Ordering):**
   - **Исправление:** `protected`-методы упорядочены согласно стандарту `@dxtmisha/functional-basic` (`isInteractiveTarget` → `resetDrag` → `clearSuppressClick`, `onClickCapture`, `onDragStart`, `onPointerDown`, `onPointerMove`, `onPointerUp`, `onWindowBlur`, `scheduleSuppressClickReset`).

## 3. Детальные замечания (`P0`–`P3`)

Открытых замечаний `P0`–`P3` не осталось. Предыдущая доработка отмены нативного браузерного HTML5-перетаскивания (`dragstart` + `event.preventDefault()` на `HTMLImageElement` в `onPointerDown` + `-webkit-user-drag: none` в `Carousel/style.scss`) верифицирована и покрыта тестами.
