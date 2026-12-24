# Спецификация визуального и функционального тестирования: `Ripple` (`D1Ripple`)

- **Целевой компонент**: `Ripple` (`packages/constructor/src/constructors/Ripple/`) / `D1Ripple`
- **Демонстрационная страница**: `packages/demo/src/pages/components/DemoRipplePage.vue` (`/component-ripple`)
- **Матрица окружений**: Chromium (Blink), Firefox (Gecko), WebKit (Safari engine), встроенный браузер (baseline) и iOS 27.3 Safari Simulator.

## Категории проверок
- `TC-VIS-001` (P0): Базовый рендеринг, формы (`rounded`, `pill`, `circle`) и наследование палитры (`red`, `blue`, `D1Button`).
- `TC-VIS-002` (P2): Тёмная тема (`.d1-dark`) и `prefers-reduced-motion: reduce` (`display: none`).
- `TC-INT-001` (P0): Клик/нажатие указателем по карточке создаёт волну `.d1-ripple__item` в точке нажатия, после завершения анимации и перехода волна удаляется из DOM.
- `TC-INT-002` (P0): Состояние `disabled` блокирует создание волн как при клике, так и при программном `addCenter()`.
- `TC-INT-003` (P1): Программное API `expose` (`addCenter()`, `add(24, 24)`, `add(0, 0)`, `add(-20, -20)`, `add(999, 999)`, `add(undefined)`, `Burst (3 waves)`).
- `TC-INT-004` (P1): Жизненный цикл (`v-if` `Toggle Mount`).
- `TC-BND-001` (P1): Скрытый контейнер `display: none` (`Trigger Hidden Ripple`) не создаёт волн; узкий контейнер `240px` работает без переполнения.
- `TC-RSP-001` (P1): Адаптивность `1440×900`, `768×1024`, `375×812` + iOS 27.3 Safari.
- `TC-A11Y-001` (P1): Декоративный `aria-hidden="true"` на `.d1-ripple` и доступная активация кнопки `Activate Accessible Control (Enter / Space / Click)` с клавиатуры (`Enter`/`Space`).
- `TC-LOG-001` (P0): `0` `console.error`, `0` `pageerror`, `0` failed requests.
