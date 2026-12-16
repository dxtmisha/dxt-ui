# Спецификация тест-кейсов: D1SegmentControl

- **Сущность**: `D1SegmentControl`
- **Путь к исходному коду**: `packages/constructor/src/constructors/SegmentControl`, `packages/d1/src/components/Ui/SegmentControl`, `packages/demo/src/pages/components/DemoSegmentControlPage.vue`
- **Целевой URL**: `http://localhost:3000/component-segment-control`
- **Справочные материалы**: Нет
- **Последняя проверка / обновление**: `2026-12-16`
- **Всего тест-кейсов**: `6`

---

## 1. Обзор матрицы покрытия

| Категория | Код | Кол-во | Приоритеты | Область фокуса |
| :--- | :--- | :--- | :--- | :--- |
| **Визуал и токены** | `VIS` | 1 | P0 | Базовый рендер 9 групп, `horizontalScrollAlign: 'block'`/`'left'`, `horizontalScrollBleed: false`, `divider`, `disabled`/`loading` |
| **Интерактивность и функциональность** | `INT` | 1 | P0 | Клики и `v-model:selected`, быстрое переключение (`rAF`), блокировка `disabled`/`loading`, `@click`, `expose().ids()`, `mount/unmount` |
| **Границы и крайние случаи** | `BND` | 1 | P1 | Числовое значение `0`, кавычки в `data-value`, Unicode, XSS-экранирование, слоты `#leading`/`#trailing`, `tag="span"` |
| **Адаптивность и вьюпорты** | `RSP` | 1 | P1 | Desktop (`1920×1080`, `1440×900`), Tablet (`768×1024`), Mobile (`375×812`) |
| **Доступность (A11Y)** | `A11Y` | 1 | P1 | `role="tablist"`, `aria-orientation="horizontal"`, `tabindex="0"`, `aria-disabled`, клавиши `End`/`Enter` |
| **Консоль и рантайм** | `LOG` | 1 | P0 | События `@click`, `0` ошибок консоли, Vue-предупреждений и сетевых сбоев |

---

## 2. Детальные тест-кейсы

### 2.1 Визуал и дизайн-система (`VIS`)
#### [TC-VIS-01] Рендеринг 9 групп `D1SegmentControl`, дефолтных настроек скролла, `divider`, `disabled` и `loading`
- **Приоритет**: `P0 (Critical)`
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-VIS-01.png`)

### 2.2 Интерактивность и функциональность (`INT`)
#### [TC-INT-01] Переключение сегментов (`rAF`), блокировка `disabled`/`loading`, `@click`, `ids()` и `mount/unmount`
- **Приоритет**: `P0 (Critical)`
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-INT-01.png`)

### 2.3 Границы и крайние случаи (`BND`)
#### [TC-BND-01] Числовой `0`, кастомные ключи, слоты, `tag="span"`, Unicode, XSS и узкий контейнер
- **Приоритет**: `P1 (High)`
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-BND-01.png`)

### 2.4 Адаптивность и вьюпорты (`RSP`)
#### [TC-RSP-01] Проверка адаптивности на `1920×1080`, `1440×900`, `768×1024`, `375×812`
- **Приоритет**: `P1 (High)`
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-RSP-01.png`)

### 2.5 Доступность (`A11Y`)
#### [TC-A11Y-01] Роли WAI-ARIA, `aria-disabled` для `disabled`/`loading` и клавиатурная навигация (`End` + `Enter`)
- **Приоритет**: `P1 (High)`
- **Тип доказательства**: `Console/Log`

### 2.6 Консоль и рантайм (`LOG`)
#### [TC-LOG-01] Мониторинг ошибок консоли, Vue-предупреждений и сетевых сбоев
- **Приоритет**: `P0 (Critical)`
- **Тип доказательства**: `Console/Log`
