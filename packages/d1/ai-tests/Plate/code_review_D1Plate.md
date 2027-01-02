# Код-ревью: `D1Plate.vue`

## 1. Итог и оценка

**A, 98**

| Категория | Оценка |
| --- | :---: |
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | B |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

## 2. Исправлено сразу

### P2 · `D1Plate.vue` · Неиспользуемые импорты

Убраны `inArray`, `isFilled`, `propsValues`, добавленные шаблоном генератора. `vue-tsc` и ESLint проходят.

## 3. Замечания

### P3 · Акцентные дочерние элементы в режиме `inverse`

`D1Button` с `outline` / `text` и `D1Link` сохраняют цвет `primary` и плохо читаются на инверсной подложке в обеих темах. В обычном режиме они читаются. Кейс оставлен в демо `/component-plate`.
