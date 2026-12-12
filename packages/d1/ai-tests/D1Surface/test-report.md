# Отчёт о визуальном и функциональном тестировании: D1Surface

## 1. Сводка

- **Компонент:** `D1Surface` (`@dxtmisha/d1`)
- **Исходный код:** [`Surface`](../../src/components/Ui/Surface/), [`constructor/Surface`](../../../constructor/src/constructors/Surface/)
- **Demo / Целевой URL:** `http://localhost:3000/component-surface`
- **Материалы:** отсутствуют
- **Дата тестирования (UTC):** `2026-12-12T07:36:50Z`
- **Окружение:** `Headless Chrome (puppeteer / CDP, Desktop 1440x900, Tablet 768x1024, Mobile 375x812 / 320x568)`
- **Покрытие тест-кейсов:** 11 / 11 (`100%`)
- **Итог:** **11 ✅, 0 ⚠️, 0 ❌** — структура панель/голова/тело, голова через props и слоты, состояния головы/иконок, внешний вид (`primary`/`secondary`), `elevation` (sm/md/lg), 24 палитры (primary+palette), тег, blur, интерактив, границы, адаптивность, ARIA-id и runtime-здоровье соответствуют контракту.

---

## 2. Базовая матрица

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовая панель и голова через props / слоты | ✅ | basic: без головы, с телом; props-head: голова `.d1-surface__head` («Account Settings»), тело отдельно; slots-head: голова из слотов («Slot Label») | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Варианты корневого тега и blur | ✅ | теги SECTION/ARTICLE/ASIDE присутствуют; blur-класс включается и выключается | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Состояния головы и свойства иконок | ✅ | `selected` → `d1-cell--selected`; `icon` объект (iconActive); `iconTurn`/`iconDir`/`iconHide`/`iconPalette`; `iconAttrs` → `data-surface-icon="marked"`; `captionDecorative`; trailing-варианты; 0 ошибок | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |
| `TC-VIS-004` | Внешний вид (primary/secondary), blur, elevation | ✅ | классы `d1-surface--primary/--secondary/--blur`; elevation sm/md/lg → `box-shadow` различается, `border-radius` 8/16/24px | ![TC-VIS-004](./screenshots/TC-VIS-004.png) |
| `TC-VIS-005` | Все 24 палитры (primary + palette) | ✅ | 24 панели, классы `d1-palette--<name>`, 24 различных фона (палитра перекрашивает primary; на базовой панели фон = `--d1-sys-background-1`) | ![TC-VIS-005](./screenshots/TC-VIS-005.png) |

### 2.2 Интерактив и состояния (`INT`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Переключение головы, имени, blur, cellAttrs | ✅ | Hide Head → голова скрыта; Show Head → возвращена; Rename → «Renamed Settings»; cellAttrs dynamic → класс `d1-cell--dynamic` | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Регрессия: голова только из слотов | ✅ | slots-only: голова присутствует («Slots-Only Header»); пустая панель: 0 детей | ![TC-INT-002](./screenshots/TC-INT-002.png) |

### 2.3 Граничные случаи (`BND`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Пустая панель, длинные тексты, узкий контейнер | ✅ | длинная метка/описание в границах родителя; узкий бокс 240px, панель внутри | ![TC-BND-001](./screenshots/TC-BND-001.png) |

### 2.4 Адаптивность (`RSP`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Отсутствие переполнений на 4 вьюпортах | ✅ | 1440/1440, 768/768, 375/375, 320/320; overflowing=0 | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | id метки/описания для ARIA-связывания | ✅ | `#surface-label-id` («Linked Label») и `#surface-description-id` («Linked description») присутствуют; role головы опционален (null для неинтерактивной Cell) | — |

### 2.6 Консоль и runtime (`LOG`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Ноль ошибок консоли, Vue, runtime, сети | ✅ | consoleErrors=0, vueWarnings=0, pageErrors=0, networkErrors=0 | — |

---

## 3. AI-аудит и рекомендации

1. **Исправленный дефект головы из слотов:** `CellInclude` теперь принимает слоты родителя прямым объектом (как `LabelInclude`), фильтрует их через `CellInclude.getCellSlots` (только слоты Cell) и учитывает в `is`; `render()` откатывается к слотам конструктора. Дополнительно исправлена регрессия доработки: инстанс-геттер `is` использовал нефильтрованные слоты (с родительским `default`), из-за чего голова не скрывалась при очистке props — теперь `is` фильтрует слоты, и `TC-INT-001` (Hide Head) проходит. Регрессия покрыта юнит-тестами `CellInclude`/`SurfaceDesign`.
2. **Демо-нюанс cellAttrs:** постоянный `cellAttrs` удерживает голову видимой даже при очистке label/description (предикат `CellInclude.is` учитывает `cellAttrs`). В демо `cellAttrs` сделан условным (`showHead ? … : undefined`), чтобы переключение головы работало ожидаемо. Рекомендация: документировать, что `cellAttrs` сам по себе активирует голову.
3. **Производительность и семантика:** панель лёгкая (голова рендерится лениво через `callInstance`), без слушателей/таймеров; консоль и сеть чистые; id метки/описания предоставлены для внешнего ARIA-связывания (внутренний `aria-labelledby` не задаётся — это контракт Cell). Рекомендация: сохранять ленивую инстанциацию головы.