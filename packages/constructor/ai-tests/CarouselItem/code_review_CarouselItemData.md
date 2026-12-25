# Код-ревью файла: `CarouselItemData.ts`

Файл: [CarouselItemData.ts](../../src/constructors/CarouselItem/CarouselItemData.ts)

## 1. Итоговая оценка и сводка по категориям

**Оценка: A (100/100)**, до исправлений C (`85/100`, cap C, Frozen).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Чёткий класс данных с единственной ответственностью и методом `resolveAriaLabel` |
| Зависимости и использование | A | Зависит от `CarouselItemProps`, `AriaStaticInclude` и `@dxtmisha/functional-basic` без циклов |
| Современность (vs Legacy) | A | Строгий TypeScript, геттеры, стандартный `AriaStaticInclude` |
| Дизайн класса | A | Строгий порядок членов (конструктор → публичные геттеры/методы → `protected`) |
| Безопасность | A | HTML не конкатенируется, строковые шаблоны `aria-label` формируются безопасно |
| Доступность и ARIA | A | Ссылки `<a>` (`href` / `to`) используют видимый текст слота; `<a>` без назначения и роли не получает `aria-label` |
| SSR и изоморфизм | A | Чистое чтение `props`, отсутствие обращений к DOM и межкадрового состояния |
| Безопасность памяти | A | Нет таймеров, слушателей, кешей и подписок |
| Баги и граничные случаи | A | Корректно обрабатывает числовой `0`, `-1.5`, пустые строки и все комбинации `href` / `to` / `tag="a"` |
| Unit-тесты | A | [CarouselItemData.test.ts](../../src/constructors/CarouselItem/__tests__/CarouselItemData.test.ts): 12/12 PASS (расширено кейсами на ссылки, явный `ariaLabel`, `role="link"` и `tag="a"` без назначения) |
| Правила проекта | A | Двуязычный JSDoc/TSDoc (`EN / RU`), без `any`, без сокращений |

## 2. Применённые автоматические исправления (`P2` и `P1`)

- **Уровень `P1` (Доступность / WCAG 2.5.3 и ARIA 1.2) — [CarouselItemData.ts](../../src/constructors/CarouselItem/CarouselItemData.ts#L31-L51), [строки 138–157](../../src/constructors/CarouselItem/CarouselItemData.ts#L138-L157):**
  Выделен защищённый метод `resolveAriaLabel(role)`:
  1. Автоматический индекс `${slide} / ${total}` передаётся в `aria-label` только для не-ссылочных ролей слайда (`role && role !== 'link'`).
  2. Ссылки (`role === 'link'`, `href` или `to`) используют видимый текст слота и принимают `aria-label` только при явном непустом `props.ariaLabel`.
  3. Плейсхолдер `<a tag="a">` без `href`, `to` и `role` не получает `aria-label` (сохраняется валидная семантика без `aria-prohibited-attr` на `generic`).
- **Верификация:** `CarouselItemData.test.ts` (12/12 PASS), `CarouselItem.test.ts` (12/12 PASS), `CarouselItem.ssr.test.ts` (4/4 PASS), `axe-core` в Chromium/Firefox/WebKit (`0` нарушений `label-content-name-mismatch`).

```diff
   get aria(): AriaList {
     const role = this.role
     const aria: AriaList = {
       ...AriaStaticInclude.role(role),
-      ...AriaStaticInclude.label(this.label)
+      ...AriaStaticInclude.label(this.resolveAriaLabel(role))
     }
```

```diff
+  protected resolveAriaLabel(role: RoleType | undefined): string | undefined {
+    const { ariaLabel, href, to } = this.props
+
+    if (role && role !== 'link') {
+      return this.label
+    }
+
+    if (role === 'link' || href || to) {
+      return ariaLabel?.trim() ? ariaLabel : undefined
+    }
+
+    return undefined
+  }
```

## 3. Подробные находки и дефекты (`P0`–`P3`)

Открытых находок `P0`–`P3` нет.
