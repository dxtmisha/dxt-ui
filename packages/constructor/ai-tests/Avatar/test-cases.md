# Тест-кейсы: `Avatar` (`D1Avatar`)

- **Компонент:** `D1Avatar` (`packages/d1/src/components/Ui/Avatar/D1Avatar.vue`)
- **Конструктор:** `packages/constructor/src/constructors/Avatar/`
- **Демо-страница:** `http://localhost:3001/component-avatar` (`packages/demo/src/pages/components/DemoAvatarPage.vue`)

## VIS — Визуальный рендеринг

### [TC-VIS-001] Базовый рендер, сокращение инициалов и размеры (`xs..xl`)
- Priority: P1
- Steps: Проверить `MI`, `Misha Ivanov`, `A`, `0`, `NV`, `ИП`, `🚀A` и размеры `xs..xl` (`32..64px`)
- Expected result: Корректные инициалы (включая вьетнамский текст, кириллицу и emoji) и точные размеры `32/40/48/56/64px`

### [TC-VIS-002] Изображения, иконки и `imageAttrs`
- Priority: P1
- Steps: Проверить загрузку всех 8 элементов секции `Images, Icons & imageAttrs`
- Expected result: Все изображения загружаются без ошибок, `tagImg: true` рендерит `<img alt="Avatar image tag">`

### [TC-VIS-003] Бейджи и `badgeAttrs`
- Priority: P1
- Steps: Проверить `badge-dot`, `badge="5"`, `:badge="0"`, `badge="new"`, объект `badge` и `badgeAttrs` (`bottom`/`left`)
- Expected result: Бейджи отображаются поверх слоя метки без перекрытия

### [TC-VIS-004] 24 палитры, тёмная тема и `RTL`
- Priority: P1
- Steps: Проверить 24 палитры в светлой теме, переключить `Theme: Dark` и `Direction: RTL` через глобальные кнопки `App.vue`, вернуть `Light + LTR`
- Expected result: Палитры и состояния отображаются, раскладка и позиции бейджей зеркалятся в `RTL`

## INT — Функциональное поведение

### [TC-INT-001] Интерактивные действия, блокировки, события и `expose`
- Priority: P1
- Steps: Проверить `Read Expose`, `Update Value & Read Expose`, клик, `Toggle Disabled`, `Toggle Readonly`, `Toggle Skeleton`, `Toggle Image (@load)`, `Blocked Disabled`, `Blocked Readonly`
- Expected result: `getValue`/`getDetail` обновляются, события срабатывают только в enabled-состоянии, скелетон и `@load` работают

### [TC-INT-002] Ссылки, слоты и жизненный цикл (`Mount / Unmount`)
- Priority: P1
- Steps: Проверить `<a>` ссылки, пользовательский слот, `tabindex="-1"`, `Unmount Avatar` / `Mount Avatar`
- Expected result: Ссылки без `role="button"`, слот рендерится, размонтирование и повторное монтирование проходят чисто

## BND — Граничные значения

### [TC-BND-001] Пустые, числовые, длинные и XSS-значения
- Priority: P1
- Steps: Проверить `""`, `" "`, пустой аватар, `0`, `-7`, `3.5`, длинную строку, XSS `<img src=x onerror=alert(1)>`, `Narrow Box`
- Expected result: Нет переполнения и XSS-инъекции (`0` внедрённых `<img>`)

## RSP — Адаптивность

### [TC-RSP-001] Проверка на 4 разрешениях
- Priority: P1
- Steps: Проверить `1440×900`, `768×1024`, `375×812`, `320×568`
- Expected result: `0px` горизонтального переполнения

## A11Y — Доступность

### [TC-A11Y-001] Роли, `tabindex`, `aria-label` и иерархия заголовков
- Priority: P1
- Steps: Проверить `role`, `tabindex`, `aria-label` и заголовки страницы
- Expected result: Корректные роли и фокус; замечания по заголовкам демо фиксируются отдельно

## LOG — Runtime и сеть

### [TC-LOG-001] Консоль и сетевые запросы
- Priority: P1
- Steps: Проверить ошибки консоли и ответы сети `>= 400`
- Expected result: `0` ошибок консоли и `0` неудачных запросов
