# Код-ревью файла: `CarouselItem.ts`

Файл: [CarouselItem.ts](../../src/constructors/CarouselItem/CarouselItem.ts)

## 1. Итоговая оценка и сводка по категориям

**Оценка: A (100/100)**, до исправлений A (`96/100`).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Наследует `DesignConstructorAbstract`, инстанциирует зависимости в конструкторе через DI |
| Зависимости и использование | A | Изолированные `CarouselItemData`, `EventClickInclude`, `ImageInclude`, `SkeletonInclude`, `CarouselItemExpose`; регрессий после `8ed4a032f` нет |
| Современность (vs Legacy) | A | Реактивные `computed`, ленивые `ImageInclude`/`SkeletonInclude` через `canCreate`, аннотация `/* #__PURE__ */` на константе верхнего уровня |
| Дизайн класса | A | `CarouselItemConstructors` локально в файле, порядок членов (свойства → публичные геттеры → `protected`-методы) соблюдён |
| Безопасность | A | Без небезопасных DOM-инъекций; фильтрация ссылок делегирована `EventClickInclude` |
| Доступность и ARIA | A | Корректный проброс `aria`, `hideUnselected` (`inert`, `tabindex="-1"`, `aria-hidden="true"`), клавиатура `Enter`/`Space` (в том числе изоляция вложенных контролов) |
| SSR и изоморфизм | A | Полностью изоморфен в Node/SSR без обращений к DOM на этапе инициализации |
| Безопасность памяти | A | Собственных таймеров и слушателей нет |
| Баги и граничные случаи | A | Клики и нажатия клавиш на вложенных интерактивных элементах слота (`button`, `a[href]`, поля ввода) не всплывают в события `click`/`clickLite` слайда |
| Unit-тесты | A | [CarouselItem.unit.test.ts](../../src/constructors/CarouselItem/__tests__/CarouselItem.unit.test.ts) (`11/11` PASS) и [CarouselItem.test.ts](../../src/constructors/CarouselItem/__tests__/CarouselItem.test.ts) (`12/12` PASS) |
| Правила проекта | A | Двуязычный TSDoc, без `any`, без сокращений, `/* #__PURE__ */` соблюдён |

## 2. Применённые автоматические исправления (`P2`)

- **Уровень `P2` (Взаимодействие с вложенными контролами) — [CarouselItem.ts](../../src/constructors/CarouselItem/CarouselItem.ts#L19-L32), [строки 96–113](../../src/constructors/CarouselItem/CarouselItem.ts#L96-L113), [строки 157–185](../../src/constructors/CarouselItem/CarouselItem.ts#L157-L185):**
  Добавлена константа `NESTED_CONTROL_SELECTOR` (`/* #__PURE__ */`) и метод `isNestedControlClick(event)`, благодаря чему клик мышью по вложенным интерактивным элементам (`button`, `a[href]`, `input`, `[role="button"]:not([data-event-type])`) внутри кликабельного `CarouselItem` не дублируется на слайде, сохраняя поведение, согласованное с `EventClickInclude.onKeydown`. Элементы с `[data-event-type]` по-прежнему пробрасываются наверх.
- **Верификация:** `CarouselItem.unit.test.ts` (11/11 PASS), `CarouselItem.test.ts` (12/12 PASS), в браузере клик по `Focusable Slide Content` увеличил `Nested Button Clicks` с `0` до `1` без вызова `clickLite` на слайде, при этом `Enter` и `Space` на сфокусированном `promo-4` корректно вызвали `clickLite`.

```diff
+const NESTED_CONTROL_SELECTOR = /* #__PURE__ */ [
+  'input', 'textarea', 'select', 'button', 'a[href]', ...
+].join(', ')
```

```diff
+    const eventBinds: ConstrBind = this.props.click
+      ? {
+          ...event.href,
+          onClick: (mouseEvent: MouseEvent, options?: EventClickValue) => {
+            if (!options && this.isNestedControlClick(mouseEvent)) {
+              return
+            }
+
+            event.onClick(mouseEvent, options)
+          },
+          onKeydown: event.onKeydown
+        }
+      : {
+          ...event.href
+        }
```

## 3. Подробные находки и дефекты (`P0`–`P3`)

Открытых находок `P0`–`P3` нет.
