# Code review: сущность NavigationPanel

- **Файл:** `packages/constructor/src/constructors/NavigationPanel`, `packages/d1/src/components/Ui/NavigationPanel`, демо `DemoNavigationPanelPage.vue`
- **Дата:** 2026-12-25

## 1. Резюме и оценка

Компонент работает: два вида, дополнительные меню, общие и отдельные списки, адаптив, плавная смена ширины. Все пакеты пересобраны, демо приведена к стандарту проекта. Клавиатура в списках, потеря фокуса, имя пункта с бейджем и анимация на первом показе, найденные в браузере, исправлены. Узкий экран исправлен в `d1`. Открыты замечания axe к разметке списков.

**Оценка:** 76/100 (C) → после исправлений 82/100 (B) → после клавиатуры и фокуса 90/100 (A) → после регрессионного прогона **90/100 (A)**: два дефекта исправлены, добавлены открытые замечания 3.6 и 3.7 → после мобильной ширины **94/100 (A)**.

| Категория | Статус | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | ✅ | Замечаний нет |
| Dependencies & Usages | ✅ | Замечаний нет |
| Modernity vs Legacy | ✅ | Замечаний нет |
| Component/Class/Hook Design | ✅ | Замечаний нет, 3.4 закрыто |
| Security | ✅ | Замечаний нет |
| Accessibility & ARIA | ⚠️ | 3.1 и 3.2 исправлены, открыты 3.6 и 3.7 |
| SSR & Isomorphism | ✅ | Замечаний нет |
| Memory Safety | ✅ | Замечаний нет |
| Bugs & Edge Cases | ✅ | 3.3 исправлено, 3.8 мелкое |
| Unit Tests | ✅ | Тесты на каждый класс, включая SSR |
| Project Rules | ⚠️ | Ручной класс `compact` в `d1` |

## 2. Применённые исправления

### 2.1. `NavigationPanelList.ts`: группы и бейдж

- **Важность:** P2
- **Категория:** Bugs & Edge Cases, Accessibility
- **Причина:** Подробности в `code_review_NavigationPanelList.ts.md`.

### 2.2. `index.ts`: экспорт `NavigationPanelAdaptive`

- **Важность:** P2
- **Категория:** Architecture & Modularity
- **Причина:** Подробности в `code_review_NavigationPanelAdaptive.ts.md`.

### 2.3. Порядок методов и тесты

- **Важность:** P3
- **Категория:** Project Rules, Unit Tests
- **Причина:** Порядок в трёх классах, новые тесты классов и include-классов.

### 2.4. `DemoNavigationPanelPage.vue`

- **Важность:** P3
- **Категория:** Project Rules
- **Причина:** Переписана: `DemoBox`, группы по сценариям, все свойства, слоты, события и методы с видимыми значениями, RTL, границы, жизненный цикл.

**Проверка:** `vitest` — 32 файла, 238 тестов пройдены; `eslint` и `vue-tsc -b` — без ошибок.

### 2.5. Клавиатура и возврат фокуса

- **Важность:** P1
- **Категория:** Accessibility
- **Причина:** См. 3.1 и 3.2. Новый класс `NavigationPanelFocus` и метод `ListControl.getRootBinds` покрыты тестами; пофайловое ревью `NavigationPanelFocus.ts` — в `code_review_NavigationPanelFocus.ts.md`.

**Проверка после правок:** `vitest` — 904 файла, 7586 тестов пройдены; `eslint` и `vue-tsc -b` — без ошибок; в демо проверены оба вида.

## 3. Подробные находки

### 3.1. [P1] Пункты нельзя было выбрать с клавиатуры — исправлено

Регрессия коммита `28b38c69a`: `NavigationList.binds` вызывал `onFocus` только при `control`, где он ничего не делает; `NavigationRail` без `control` не создавал `ListControl`. Привязки корня списка вынесены в `ListControl.getRootBinds` и используются `List`, `NavigationList` и `NavigationRail`.

### 3.2. [P2] Потеря фокуса после закрытия меню — исправлено

`NavigationPanelFocus` запоминает элемент при открытии меню и возвращает фокус при закрытии: на него, на тот же перерисованный список или пункт, на выбранный пункт, на первый пункт.

### 3.3. [P2] Переполнение на узком экране — исправлено

В `packages/d1/src/components/Ui/NavigationPanel/properties.json` добавлен блок `media-max|md`: `width` = `88dvw`, `menuWidth` = `88dvw` минус ширина компактной полосы, меню полного вида — на всю ширину вида. Решение по просьбе разработчика, `constructor` не менялся.

### 3.4. [P2] `MotionFlip` участвовал формально — исправлено

Полный и компактный виды переключаются слайдами `MotionFade` через новый `MotionFadeInclude`; `MotionFlip`, `MotionFlipInclude` и `NavigationPanelMotion` убраны. Ревью `MotionFadeInclude` — в `code_review_MotionFadeInclude.ts.md`.

### 3.5. [P2] Анимация на первом показе — исправлено

Прежнее решение (возврат анимации на третьем кадре) оказалось ненадёжным: в 3 загрузках из 13 списки всё равно переходили с анимацией. Теперь виды на первом показе рисуются заново (`getViewsKey`), а укорачивающее правило `--instant` для `MotionFade` из `style.scss` убрано. Подробности в `code_review_NavigationPanelAdaptive.ts.md`.

### 3.6. [P2] Разметка списков не проходит axe

Внутри панели: у `listbox` нет доступного имени (`aria-input-field-name`), внутри него лежат `separator` и кнопка группы (`aria-required-children`, `nested-interactive`, `aria-required-parent`), у пункта-меню `aria-expanded` на `option` (`aria-allowed-attr`). Разметка принадлежит `NavigationList`, `NavigationRail` и `List`, панель её не меняет. Не исправлено: затрагивает общие компоненты, а для имён двух списков нужны новые тексты.

### 3.7. [P3] Короткая подпись вне доступного имени

См. `code_review_NavigationPanelList.ts.md`, 3.2.

### 3.8. [P3] Меню полного вида берёт `menuWidth`

`style.scss`, блок `&__menu--open, &__menuBody`. Если дизайн-система задаст разные `width` и `menuWidth`, меню в полном виде не совпадёт по ширине с видом. В `d1` это перекрыто правилом `width: 100%`.

**Проверка после регрессионного прогона:** `vitest` по панели — 8 файлов, 62 теста; `eslint` и `vue-tsc -b` — без ошибок; `constructor` и `d1` пересобраны.

### 3.9. [P3] Замечания регрессии — исправлены

Проверено только в Chromium.

- `Escape` закрывает меню (`NavigationPanelState.closeMenuByKey`); клавиша, обработанная внутренним элементом, не перехватывается. Меню полного вида забирает фокус заменяемых списков (`NavigationPanelFocus`).
- Свой `labelShort`, которого нет в полном тексте, входит в доступное имя первым.
- `NavigationRail` рисует `subtitle` подзаголовком, а не кликабельным пунктом; токены в `d1`.
- `NavigationItem`: бейдж остаётся в строке подписи.

**Проверка:** `vitest` по пакету `constructor` — 903 файла, 7598 тестов; `eslint` и `vue-tsc -b` — без ошибок; `constructor` и `d1` пересобраны.
