# 1. PlaceholderDesign — A, 98/100

Регрессионная проверка сборки в составе `Placeholder` от 25.12.2026 (ревизия `787614439`). Файл совпадает с версией в `ai-review.md`; тесты Vitest (`PlaceholderDesign.test.ts` — 2/2, `Placeholder.test.ts` — 1/1), ESLint, `vue-tsc` и `tsc` прошли без ошибок.

| Область | Результат |
| --- | --- |
| Архитектура и модульность | A. Сборка через `DesignConstructorAbstract`, делегирование подкомпонентов в `Include` |
| Зависимости и использование | A. `D1Placeholder` подключает `D1Image` и `D1Actions` |
| Современность | A. `h`, `mergeProps`, реактивные классы |
| Дизайн | B. Обёртка `d1-placeholder__image` создаётся только при непустом результате, но дублирует BEM-класс дочернего `Image` (`P3`, `-2`) |
| Безопасность | A. Нет сырой вставки HTML (`v-html`/`innerHTML`) |
| Доступность и ARIA | A. Передача `binds` (`aria-labelledby` / `aria-describedby`) и атрибутов корню (вопрос `role` отнесён к `Placeholder.ts`) |
| SSR | A. Проверены пустой и заполненный вывод в Node |
| Память | A. Локальные массивы `VNode`, без утечек |
| Границы | A. Порядок `image -> label -> description -> context -> actions` подтверждён в Chrome, Firefox и WebKit |
| Тесты | A. Два теста сборки и интеграционный тест прошли |
| Правила | A. Системные классы и типы сохранены |

# 2. Исправления

Автоматические исправления не выполнялись (компонент `Placeholder` находится в статусе `Frozen` по открытому дефекту `P1`).

# 3. Детальные замечания и наблюдения (`P3`)

## P3 (`-2`) — дублирование класса `.d1-placeholder__image` на обёртке `<div>` и внутреннем `<span>` (`ImageInclude`)

1. `PlaceholderDesign.tsx` (`renderBodyImage`) создаёт контейнер `h('div', this.getKeyClass('image'), this.item.image.render())`, а `ImageInclude` внутри `this.item.image.render()` автоматически добавляет тот же класс `this.naming.getSubClass('image')` (`d1-placeholder__image`) на корневой `<span>` компонента `D1Image`.
2. **Наблюдение в живом DOM (Chrome 159 / Firefox 162 / WebKit 27.2):** на обоих вложенных узлах применены одни и те же CSS-токены (`width`/`height` `112`/`160`/`240 px` и `margin-bottom: 20px`). При фиксированной высоте внешнего `<div>` внутренний `margin-bottom` не ломает отступ, но при изменении способа обёртки или `height: auto` даст двойной нижний отступ.
3. **Наблюдение по действиям:** в `initRender` блок действий добавляется после `#context`; при `actionsHide: true` контейнер `.d1-actions` полностью удаляется из DOM, после возврата `actionsHide: false` обе кнопки снова присутствуют в DOM (`Help Center` остаётся `0×0 px` по причине `D1Actions`, описанной в [code_review_Placeholder.md](./code_review_Placeholder.md)).
