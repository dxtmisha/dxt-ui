# Код-ревью: `Modal.ts`

- **Файл:** [`packages/constructor/src/constructors/Modal/Modal.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/Modal.ts)
- **Статус:** ✅ **Пройдено (`Grade A — 100/100`)** *(в рамках файла; финализация сущности `Modal` заморожена из-за `ModalAbstract.ts` / `ModalDesignAbstract.tsx`)*

---

## 1. Executive Summary & Quality Score

- **Оценка:** **Grade A — `88/100 → 100/100`** *(после исправления не-поведенческого бага `P1` с потерей `imageAttrs`)*
- **Применённые авто-правки:** `1` (не-поведенческий `P1`-баг: проброс `props.imageAttrs` в `WindowInclude`)
- **Нерешённые блокеры в этом файле:** `0 P0`, `0 P1`

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | Pass | Минималистичная специализация `ModalAbstract` с передачей `extraWindow` |
| Dependencies & Usages | Pass | Наследует `ModalAbstract`, реэкспортирует `ModalConstructors` |
| Modernity vs Legacy | Pass | Чистый ES/TS, условный spread без перезаписи `undefined` |
| Component / Class / Hook Design | Pass | Корректная неразрушающая передача опций `adaptive`, `image`, `imageAttrs`, `imagePosition`, `closeButton` |
| Security | Pass | Нет опасных операций |
| Accessibility & ARIA | N/A | Делегируется в `ModalAbstract` и `WindowInclude` |
| SSR & Isomorphism | Pass | Полностью изоморфно |
| Memory Safety | Pass | Нет собственных подписок/таймеров |
| Bugs & Edge Cases | Pass | Исправлен пропущенный проброс `props.imageAttrs` (`ImagePropsInclude`) |
| Unit Tests | Good | `Modal.unit.test.ts` (4/4) проходит; тест на `imageAttrs` будет добавлен после разморозки сущности |
| Project Rules | Pass | Двуязычный TSDoc, без `any` и сокращений |

---

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

### Fix 1 (`P1` — Objective Bug Without Contract Change): Проброс `props.imageAttrs` в `WindowInclude`
- **Локация:** [`Modal.ts:47-53`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/Modal.ts#L47-L53)
- **Обоснование:** `ModalPropsBasic` включает `ImagePropsInclude<Image>` (`image` и `imageAttrs`), аналогично `Dialog.ts:119`. В `DemoModalPage.vue:538` (`:image-attrs="{ coordinator: [10, 10, 10, 10] }"`) и `D1Modal.stories.ts:520` (`:imageAttrs="{ alt: 'Top banner image' }"`) проп `imageAttrs` явно передаётся в `D1Modal`, но `Modal.ts` ранее пересылал только `image` и `imagePosition`, молча теряя `imageAttrs`. Подтверждено в Chrome (`TC-VIS-004` на текущем `dist`): `coordinator` не применялся к `D1Image`. Исправление восстанавливает уже объявленный контракт без изменения API или логики.
- **Diff:**
```diff
       () => ({
         adaptive: 'modal',
         ...(this.props.image !== undefined ? { image: this.props.image } : {}),
+        ...(this.props.imageAttrs !== undefined ? { imageAttrs: this.props.imageAttrs } : {}),
         ...(this.props.imagePosition !== undefined ? { imagePosition: this.props.imagePosition } : {}),
         ...(this.props.barsBackHide !== undefined ? { closeButton: this.props.barsBackHide } : {})
       })
```
- **Результат проверки:** `Modal.unit.test.ts` (4/4), `Modal.test.ts` (3/3), `eslint`, `tsc --noEmit` — **0 ошибок**.

---

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` в `Modal.ts` не осталось.
*(Примечание: чтобы исправление `imageAttrs` попало в `packages/demo` и `packages/d1`, потребуется пересборка `constructor` и `d1` после согласования остальных правок по `Modal`.)*
