# Code review: NavigationPanelAdaptive.ts

- **Файл:** `packages/constructor/src/constructors/NavigationPanel/NavigationPanelAdaptive.ts`
- **Дата:** 2026-12-25

## 1. Резюме и оценка

Адаптивный вид читает CSS-переменную темы и слушает `resize` только при заданном `adaptive`. Подписки, наблюдатели и кадры снимаются при размонтировании — проверено в браузере.

**Оценка:** 92/100 (A) → после исправлений **99/100 (A)**.

| Категория | Статус | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | ✅ | Замечаний нет |
| Dependencies & Usages | ✅ | Замечаний нет |
| Modernity vs Legacy | ✅ | Замечаний нет |
| Component/Class/Hook Design | ✅ | Замечаний нет |
| Security | ✅ | Замечаний нет |
| Accessibility & ARIA | ✅ | Замечаний нет |
| SSR & Isomorphism | ✅ | `window` и `getComputedStyle` только после монтирования |
| Memory Safety | ✅ | Число обработчиков `resize` после 3 циклов монтирования не растёт |
| Bugs & Edge Cases | ✅ | Замечаний нет |
| Unit Tests | ✅ | `NavigationPanelAdaptive.test.ts` (добавлен) |
| Project Rules | ✅ | Замечаний нет |

## 2. Применённые исправления

### 2.1. `index.ts`: экспорт класса

- **Важность:** P2
- **Категория:** Architecture & Modularity
- **Причина:** Тип `NavigationPanelConstructors.adaptive` ссылается на класс, который нельзя было импортировать из пакета.

```diff
 export * from './NavigationPanel'
+export * from './NavigationPanelAdaptive'
```

### 2.2. Строки 126–157: порядок методов

- **Важность:** P3
- **Категория:** Project Rules
- **Причина:** `update` должен стоять перед `start`. Логика не менялась.

### 2.3. `__tests__/NavigationPanelAdaptive.test.ts`

- **Важность:** P3
- **Категория:** Unit Tests
- **Причина:** У класса не было своего теста.

**Проверка:** `vitest` — 32 файла, 238 тестов пройдены; `eslint` и `vue-tsc -b` — без ошибок.

### 2.4. Первый показ проигрывал анимацию (регрессионный прогон)

- **Важность:** P2
- **Категория:** Bugs & Edge Cases
- **Причина:** Кадры не гарантируют конец CSS-анимации `MotionFade`: она может стартовать позже. На 800px в 3 загрузках из 13 `--instant` снимался раньше, и полный список гас, а компактный проявлялся все 300мс. Теперь на первом показе виды рисуются заново (новый ключ), поэтому переходить нечему.

```diff
+  /** Changes when the views have to be drawn anew / Меняется, когда виды нужно нарисовать заново */
+  protected readonly viewsKey = ref(0)
+
+  getViewsKey(): string {
+    return String(this.viewsKey.value)
+  }
...
       this.instant.value = true
-      // The first frame paints the new view, the second one starts its shortened animations,
-      // the third one comes after their end events and returns the animation
-      this.startFrame(() => this.startFrame(() => this.startFrame(() => {
+      // Fading of the views cannot be shortened reliably: it may start later than the next frames
+      this.viewsKey.value++
+      // The first frame paints the new view, the second one returns the transitions
+      this.startFrame(() => this.startFrame(() => {
         this.instant.value = false
-      })))
+      }))
```

**Проверка:** тест сначала упал, после правки `vitest` по панели — 62 теста пройдены; в браузере 10 загрузок подряд без анимации.

## 3. Подробные находки

### 3.1. [P3] `getComputedStyle` на каждый `resize`

Строки 115–124 и 131–138. Значение читается при каждом событии. Заметной задержки при проверке не было; при необходимости можно объединять события по кадрам.
