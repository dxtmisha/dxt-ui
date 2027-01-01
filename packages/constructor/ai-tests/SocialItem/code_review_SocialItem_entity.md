# Код-ревью: SocialItem (сущность: класс, дизайн, include, стили, типы, d1)

Дата: 2027-01-01

## 1. Итог и оценка

**C (70) → A (98) после исправлений**

| Категория | Оценка |
| --- | --- |
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | A |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

## 2. Исправления

### P1, безопасность — `src/constructors/SocialItem/SocialItem.ts:162`
`href` из пропа попадал в ссылку без проверки протокола, хотя адрес из `value` проверяется. Ссылки на профили часто приходят от пользователей.
Воспроизведение: `href="javascript:alert(1)"` → `<a href="javascript:alert(1)">`; ожидается отсутствие ссылки.

```diff
-      return this.props.href
+      return isDangerousProtocol(this.props.href) ? undefined : this.props.href
```
Тест: `SocialItem.unit.test.ts`, проходит.

### P2, доступность — `src/constructors/SocialItem/SocialItem.ts:102`
Пустой элемент (без `type`, `icon`, адреса) получал `role="img"` без имени (axe `role-img-alt`).

```diff
-      ...(this.href ? {} : AriaStaticInclude.role('img')),
+      ...(this.href || !(this.name || this.icon) ? {} : AriaStaticInclude.role('img')),
```
Тест: `SocialItem.unit.test.ts`, проходит.

### P2, доступность — `src/constructors/SocialItem/SocialItemDesign.tsx:102`
Переданные вызывающим `aria-label` и `rel` затирались вычисленными (видно в демо: «Source code» озвучивался как «GitHub»; `rel="me"` терялся).

```diff
-        this.getAttrs(),
-        this.item.binds,
+        this.item.binds,
+        this.getAttrs(),
```
Тест: `SocialItemDesign.test.ts`, проходит.

### P2 — `src/constructors/SocialItem/SocialItem.ts:169`
У сетей без префикса адреса (`discord`, `line`, `qq`, `wechat` и др.) имя пользователя превращалось в относительную ссылку `href="dxtmisha"`. Теперь без абсолютного адреса выводится `<span>` без ссылки (решение автора: исправить). Тест проходит.

### P3, доступность — `src/constructors/SocialItem/SocialItem.ts:207`
`aria-label` заменял видимое содержимое слота (WCAG 2.5.3). Теперь при слоте название сети выводится визуально скрытым `<span>` (новый класс `__name`), доступное имя в Chrome: «GitHub ★ 1.2k». Тест проходит.

### P3 — `packages/d1/src/components/Ui/SocialItem/properties.json`
`hover` срабатывал и на `<span>` без ссылки. Перенесён внутрь `&:any-link`, проверено в Chrome.

### P2, стили — `packages/d1/src/components/Ui/SocialItem/properties.json`
Используется `palette-color`, но не было `"@@palette": "{palette}"`. Добавлено, компонент перегенерирован (появился проп `palette`), возвращены импорты `inArray` и `propsValues` в `D1SocialItem.vue`.

## 3. Замечания

- **P3** Чёрные бренд-иконки (GitHub, X) почти не видны на тёмном фоне. Оставлено по прежнему решению автора (SVG в `@dxtmisha/media`).
