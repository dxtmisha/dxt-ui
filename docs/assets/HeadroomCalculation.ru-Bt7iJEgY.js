import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/HeadroomCalculation - Реактивный калькулятор прокрутки и смещений`}),`
`,c.jsx(t.h1,{id:`класс-headroomcalculation`,children:`Класс HeadroomCalculation`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`HeadroomCalculation`}),` — это `,c.jsx(t.strong,{children:`реактивный вычислительный класс`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, используемый в `,c.jsx(t.code,{children:`HeadroomInclude`}),` для отслеживания позиции и дельты прокрутки, вычисления состояния прилипания (`,c.jsx(t.code,{children:`isSticky`}),`), нормализованных метрик трансформации (`,c.jsx(t.code,{children:`transformValue`}),`, `,c.jsx(t.code,{children:`transformPercent`}),`) и ограниченного вертикального смещения для режима скрытия `,c.jsx(t.code,{children:`disappears`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реактивное состояние прокрутки`}),` — предоставляет примитивы Vue `,c.jsx(t.code,{children:`ref`}),` и `,c.jsx(t.code,{children:`computed`}),` (`,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`disappearsValue`}),`, `,c.jsx(t.code,{children:`isSticky`}),`, `,c.jsx(t.code,{children:`transformValue`}),`, `,c.jsx(t.code,{children:`transformPercent`}),`), автоматически обновляющиеся при прокрутке и изменении реактивных `,c.jsx(t.code,{children:`props`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализованные метрики трансформации`}),` — нормализует `,c.jsx(t.code,{children:`transformThreshold`}),` к конечному неотрицательному числу, ограничивает `,c.jsx(t.code,{children:`transformValue`}),` диапазоном `,c.jsx(t.code,{children:`[0, transformThreshold]`}),` и вычисляет точный `,c.jsx(t.code,{children:`transformPercent`}),` в `,c.jsx(t.code,{children:`[0, 1]`}),` прямым делением (`,c.jsx(t.code,{children:`transformValue / transformThreshold`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Плавное смещение `,c.jsx(t.code,{children:`disappears`})]}),` — рассчитывает плавное скрытие и появление элемента с ограничением между `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`-value`}),` и `,c.jsx(t.code,{children:`-(height + 64)`}),` (`,c.jsx(t.code,{children:`DISAPPEARS_OFFSET_BUFFER`}),`), откладывая скрытие до достижения порога `,c.jsx(t.code,{children:`transformThreshold`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от лишних reflow и overscroll`}),` — возвращает `,c.jsx(t.code,{children:`0`}),` до вызова `,c.jsx(t.code,{children:`element.getPosition()`}),`, если элемент отсутствует, прокрутка не превышает `,c.jsx(t.code,{children:`0`}),` (включая отрицательный эластичный overscroll в iOS/macOS) или порог `,c.jsx(t.code,{children:`transformThreshold`}),` ещё не достигнут; гарантирует `,c.jsx(t.code,{children:`+0`}),` (без `,c.jsx(t.code,{children:`-0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Иммутабельные снимки событий`}),` — геттер `,c.jsx(t.code,{children:`eventItem`}),` возвращает независимый объект `,c.jsx(t.code,{children:`HeadroomEventItem`}),`, защищая внутреннее состояние от внешних мутаций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цепочки вызовов и расширяемость`}),` — методы `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`updateValue()`}),`, `,c.jsx(t.code,{children:`updateDisappears()`}),` и `,c.jsx(t.code,{children:`reset()`}),` возвращают `,c.jsx(t.code,{children:`this`}),`, а `,c.jsx(t.code,{children:`protected getDisappearsOffset()`}),`, `,c.jsx(t.code,{children:`valuePrevious`}),` и `,c.jsx(t.code,{children:`valueDifference`}),` позволяют переопределять логику в наследниках.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — не содержит прямых обращений к браузерным API, делегируя чтение DOM классу `,c.jsx(t.code,{children:`HeadroomElement`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует реактивные состояния прокрутки, трансформации и скрытия, привязанные к свойствам headroom и DOM-помощнику.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Входные свойства конфигурации headroom (`,c.jsx(t.code,{children:`scrollElement`}),`, `,c.jsx(t.code,{children:`disappears`}),`, `,c.jsx(t.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: HeadroomElement`}),` — Помощник работы с DOM-элементом headroom, предоставляющий позицию прокрутки и геометрию элемента.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`HeadroomCalculation`}),` — Инициализированный экземпляр реактивного калькулятора.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { HeadroomCalculation, HeadroomElement } from '@dxtmisha/constructor'

const props = { disappears: true, transformThreshold: 100 }
const element = ref<HTMLElement>()
const headroomElement = new HeadroomElement(props, element, new DesignName('d1.headroom'))
const calculation = new HeadroomCalculation(props, headroomElement)
`})}),`
`,c.jsx(t.h3,{id:`публичные-реактивные-свойства-и-геттеры`,children:`Публичные реактивные свойства и геттеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly value: Ref<number>`}),` — Текущая вертикальная позиция прокрутки в пикселях (начальное значение `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly disappearsValue: Ref<number>`}),` — Вычисленное верхнее смещение скрытия в пикселях для режима `,c.jsx(t.code,{children:`disappears`}),` (`,c.jsx(t.code,{children:`<= 0`}),`, начальное значение `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly isSticky: ComputedRef<boolean>`}),` — Реактивный флаг, указывающий, что `,c.jsx(t.code,{children:`value.value > 0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly transformValue: ComputedRef<number>`}),` — Смещение трансформации в пикселях, ограниченное диапазоном от `,c.jsx(t.code,{children:`0`}),` до `,c.jsx(t.code,{children:`transformThreshold`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly transformPercent: ComputedRef<number>`}),` — Нормализованный коэффициент прогресса трансформации в `,c.jsx(t.code,{children:`[0, 1]`}),` (`,c.jsx(t.code,{children:`transformValue / transformThreshold`}),` при `,c.jsx(t.code,{children:`transformThreshold > 0`}),`, иначе `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get eventItem(): HeadroomEventItem`}),` — Возвращает плоский объект-снимок со всеми метриками: `,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`disappearsValue`}),`, `,c.jsx(t.code,{children:`isSticky`}),`, `,c.jsx(t.code,{children:`transformThreshold`}),`, `,c.jsx(t.code,{children:`transformValue`}),`, `,c.jsx(t.code,{children:`transformPercent`}),` и `,c.jsx(t.code,{children:`valueDifference`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get transformThreshold(): number`}),` — Возвращает `,c.jsx(t.code,{children:`props.transformThreshold`}),`, нормализованный к конечному неотрицательному числу (`,c.jsx(t.code,{children:`0`}),`, если значение не задано, `,c.jsx(t.code,{children:`<= 0`}),`, `,c.jsx(t.code,{children:`NaN`}),` или `,c.jsx(t.code,{children:`±Infinity`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`обновление-и-сброс-состояния`,children:`Обновление и сброс состояния`}),`
`,c.jsx(t.h4,{id:`update`,children:c.jsx(t.code,{children:`update`})}),`
`,c.jsxs(t.p,{children:[`Последовательно обновляет текущую позицию прокрутки (`,c.jsx(t.code,{children:`updateValue()`}),`) и пересчитывает смещение скрытия (`,c.jsx(t.code,{children:`updateDisappears()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`HeadroomCalculation`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`calculation.update()
console.log(calculation.eventItem)
`})}),`
`,c.jsx(t.h4,{id:`updatedisappears`,children:c.jsx(t.code,{children:`updateDisappears`})}),`
`,c.jsxs(t.p,{children:[`Пересчитывает `,c.jsx(t.code,{children:`disappearsValue`}),` через `,c.jsx(t.code,{children:`getDisappearsOffset()`}),`, если целевой элемент существует и включён режим `,c.jsx(t.code,{children:`props.disappears`}),`; иначе сбрасывает `,c.jsx(t.code,{children:`disappearsValue`}),` в `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`HeadroomCalculation`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`calculation.updateDisappears()
`})}),`
`,c.jsx(t.h4,{id:`updatevalue`,children:c.jsx(t.code,{children:`updateValue`})}),`
`,c.jsxs(t.p,{children:[`Сохраняет предыдущее значение `,c.jsx(t.code,{children:`value`}),` в `,c.jsx(t.code,{children:`valuePrevious`}),` и считывает актуальную позицию прокрутки из `,c.jsx(t.code,{children:`element.getScroll()`}),`. Полезно вызывать перед `,c.jsx(t.code,{children:`update()`}),` при монтировании для синхронизации уже прокрученной страницы с `,c.jsx(t.code,{children:`valueDifference === 0`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`HeadroomCalculation`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`calculation.updateValue().update()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Сбрасывает `,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`valuePrevious`}),` и `,c.jsx(t.code,{children:`disappearsValue`}),` в `,c.jsx(t.code,{children:`0`}),` (автоматически сбрасывая вычисляемые `,c.jsx(t.code,{children:`isSticky`}),`, `,c.jsx(t.code,{children:`transformValue`}),`, `,c.jsx(t.code,{children:`transformPercent`}),` и `,c.jsx(t.code,{children:`valueDifference`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`HeadroomCalculation`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`calculation.reset()
`})}),`
`,c.jsx(t.h3,{id:`защищённые-члены-и-расширяемость`,children:`Защищённые члены и расширяемость`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly valuePrevious: Ref<number>`}),` — Предыдущая позиция прокрутки в пикселях, сохранённая при последнем вызове `,c.jsx(t.code,{children:`updateValue()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly valueDifference: ComputedRef<number>`}),` — Разница прокрутки, вычисляемая как `,c.jsx(t.code,{children:`valuePrevious.value - value.value`}),` (отрицательная при прокрутке вниз, положительная при прокрутке вверх).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDisappearsOffset(): number`}),` — Вычисляет ограниченное вертикальное смещение скрытия в пикселях; выполняет ранний выход с возвратом `,c.jsx(t.code,{children:`0`}),` без чтения геометрии элемента, если элемент не смонтирован, `,c.jsx(t.code,{children:`isSticky`}),` равен `,c.jsx(t.code,{children:`false`}),` либо не достигнут `,c.jsx(t.code,{children:`transformThreshold`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`headroomeventitem`,children:`HeadroomEventItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: number`}),` — Текущая позиция прокрутки в пикселях.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disappearsValue: number`}),` — Вычисленное верхнее смещение скрытия в пикселях.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSticky: boolean`}),` — Превышает ли позиция прокрутки `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformThreshold: number`}),` — Нормализованный неотрицательный порог трансформации в пикселях.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformValue: number`}),` — Ограниченное значение прокрутки для трансформации в пикселях.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformPercent: number`}),` — Нормализованный коэффициент трансформации от `,c.jsx(t.code,{children:`0`}),` до `,c.jsx(t.code,{children:`1`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`valueDifference: number`}),` — Разница между предыдущей и текущей позициями прокрутки в пикселях.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};