import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/HeadroomCalculation - Реактивный калькулятор прокрутки и смещений`}),`
`,c.jsx(n.h1,{id:`класс-headroomcalculation`,children:`Класс HeadroomCalculation`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`HeadroomCalculation`}),` — это `,c.jsx(n.strong,{children:`реактивный вычислительный класс`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, используемый в `,c.jsx(n.code,{children:`HeadroomInclude`}),` для отслеживания позиции и дельты прокрутки, вычисления состояния прилипания (`,c.jsx(n.code,{children:`isSticky`}),`), нормализованных метрик трансформации (`,c.jsx(n.code,{children:`transformValue`}),`, `,c.jsx(n.code,{children:`transformPercent`}),`) и ограниченного вертикального смещения для режима скрытия `,c.jsx(n.code,{children:`disappears`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реактивное состояние прокрутки`}),` — предоставляет примитивы Vue `,c.jsx(n.code,{children:`ref`}),` и `,c.jsx(n.code,{children:`computed`}),` (`,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`disappearsValue`}),`, `,c.jsx(n.code,{children:`isSticky`}),`, `,c.jsx(n.code,{children:`transformValue`}),`, `,c.jsx(n.code,{children:`transformPercent`}),`), автоматически обновляющиеся при прокрутке и изменении реактивных `,c.jsx(n.code,{children:`props`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализованные метрики трансформации`}),` — нормализует `,c.jsx(n.code,{children:`transformThreshold`}),` к конечному неотрицательному числу, ограничивает `,c.jsx(n.code,{children:`transformValue`}),` диапазоном `,c.jsx(n.code,{children:`[0, transformThreshold]`}),` и вычисляет точный `,c.jsx(n.code,{children:`transformPercent`}),` в `,c.jsx(n.code,{children:`[0, 1]`}),` прямым делением (`,c.jsx(n.code,{children:`transformValue / transformThreshold`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Плавное смещение `,c.jsx(n.code,{children:`disappears`})]}),` — рассчитывает плавное скрытие и появление элемента с ограничением между `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`-value`}),` и `,c.jsx(n.code,{children:`-(height + 64)`}),` (`,c.jsx(n.code,{children:`DISAPPEARS_OFFSET_BUFFER`}),`), откладывая скрытие до достижения порога `,c.jsx(n.code,{children:`transformThreshold`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от лишних reflow и overscroll`}),` — возвращает `,c.jsx(n.code,{children:`0`}),` до вызова `,c.jsx(n.code,{children:`element.getPosition()`}),`, если элемент отсутствует, прокрутка не превышает `,c.jsx(n.code,{children:`0`}),` (включая отрицательный эластичный overscroll в iOS/macOS) или порог `,c.jsx(n.code,{children:`transformThreshold`}),` ещё не достигнут; гарантирует `,c.jsx(n.code,{children:`+0`}),` (без `,c.jsx(n.code,{children:`-0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Иммутабельные снимки событий`}),` — геттер `,c.jsx(n.code,{children:`eventItem`}),` возвращает независимый объект `,c.jsx(n.code,{children:`HeadroomEventItem`}),`, защищая внутреннее состояние от внешних мутаций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цепочки вызовов и расширяемость`}),` — методы `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`updateValue()`}),`, `,c.jsx(n.code,{children:`updateDisappears()`}),` и `,c.jsx(n.code,{children:`reset()`}),` возвращают `,c.jsx(n.code,{children:`this`}),`, а `,c.jsx(n.code,{children:`protected getDisappearsOffset()`}),`, `,c.jsx(n.code,{children:`valuePrevious`}),` и `,c.jsx(n.code,{children:`valueDifference`}),` позволяют переопределять логику в наследниках.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — не содержит прямых обращений к браузерным API, делегируя чтение DOM классу `,c.jsx(n.code,{children:`HeadroomElement`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует реактивные состояния прокрутки, трансформации и скрытия, привязанные к свойствам headroom и DOM-помощнику.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Входные свойства конфигурации headroom (`,c.jsx(n.code,{children:`scrollElement`}),`, `,c.jsx(n.code,{children:`disappears`}),`, `,c.jsx(n.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: HeadroomElement`}),` — Помощник работы с DOM-элементом headroom, предоставляющий позицию прокрутки и геометрию элемента.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`HeadroomCalculation`}),` — Инициализированный экземпляр реактивного калькулятора.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { HeadroomCalculation, HeadroomElement } from '@dxtmisha/constructor'

const props = { disappears: true, transformThreshold: 100 }
const element = ref<HTMLElement>()
const headroomElement = new HeadroomElement(props, element, new DesignName('d1.headroom'))
const calculation = new HeadroomCalculation(props, headroomElement)
`})}),`
`,c.jsx(n.h3,{id:`публичные-реактивные-свойства-и-геттеры`,children:`Публичные реактивные свойства и геттеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly value: Ref<number>`}),` — Текущая вертикальная позиция прокрутки в пикселях (начальное значение `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly disappearsValue: Ref<number>`}),` — Вычисленное верхнее смещение скрытия в пикселях для режима `,c.jsx(n.code,{children:`disappears`}),` (`,c.jsx(n.code,{children:`<= 0`}),`, начальное значение `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly isSticky: ComputedRef<boolean>`}),` — Реактивный флаг, указывающий, что `,c.jsx(n.code,{children:`value.value > 0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly transformValue: ComputedRef<number>`}),` — Смещение трансформации в пикселях, ограниченное диапазоном от `,c.jsx(n.code,{children:`0`}),` до `,c.jsx(n.code,{children:`transformThreshold`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly transformPercent: ComputedRef<number>`}),` — Нормализованный коэффициент прогресса трансформации в `,c.jsx(n.code,{children:`[0, 1]`}),` (`,c.jsx(n.code,{children:`transformValue / transformThreshold`}),` при `,c.jsx(n.code,{children:`transformThreshold > 0`}),`, иначе `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get eventItem(): HeadroomEventItem`}),` — Возвращает плоский объект-снимок со всеми метриками: `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`disappearsValue`}),`, `,c.jsx(n.code,{children:`isSticky`}),`, `,c.jsx(n.code,{children:`transformThreshold`}),`, `,c.jsx(n.code,{children:`transformValue`}),`, `,c.jsx(n.code,{children:`transformPercent`}),` и `,c.jsx(n.code,{children:`valueDifference`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get transformThreshold(): number`}),` — Возвращает `,c.jsx(n.code,{children:`props.transformThreshold`}),`, нормализованный к конечному неотрицательному числу (`,c.jsx(n.code,{children:`0`}),`, если значение не задано, `,c.jsx(n.code,{children:`<= 0`}),`, `,c.jsx(n.code,{children:`NaN`}),` или `,c.jsx(n.code,{children:`±Infinity`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`обновление-и-сброс-состояния`,children:`Обновление и сброс состояния`}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Последовательно обновляет текущую позицию прокрутки (`,c.jsx(n.code,{children:`updateValue()`}),`) и пересчитывает смещение скрытия (`,c.jsx(n.code,{children:`updateDisappears()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`HeadroomCalculation`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`calculation.update()
console.log(calculation.eventItem)
`})}),`
`,c.jsx(n.h4,{id:`updatedisappears`,children:c.jsx(n.code,{children:`updateDisappears`})}),`
`,c.jsxs(n.p,{children:[`Пересчитывает `,c.jsx(n.code,{children:`disappearsValue`}),` через `,c.jsx(n.code,{children:`getDisappearsOffset()`}),`, если целевой элемент существует и включён режим `,c.jsx(n.code,{children:`props.disappears`}),`; иначе сбрасывает `,c.jsx(n.code,{children:`disappearsValue`}),` в `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`HeadroomCalculation`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`calculation.updateDisappears()
`})}),`
`,c.jsx(n.h4,{id:`updatevalue`,children:c.jsx(n.code,{children:`updateValue`})}),`
`,c.jsxs(n.p,{children:[`Сохраняет предыдущее значение `,c.jsx(n.code,{children:`value`}),` в `,c.jsx(n.code,{children:`valuePrevious`}),` и считывает актуальную позицию прокрутки из `,c.jsx(n.code,{children:`element.getScroll()`}),`. Полезно вызывать перед `,c.jsx(n.code,{children:`update()`}),` при монтировании для синхронизации уже прокрученной страницы с `,c.jsx(n.code,{children:`valueDifference === 0`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`HeadroomCalculation`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`calculation.updateValue().update()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Сбрасывает `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`valuePrevious`}),` и `,c.jsx(n.code,{children:`disappearsValue`}),` в `,c.jsx(n.code,{children:`0`}),` (автоматически сбрасывая вычисляемые `,c.jsx(n.code,{children:`isSticky`}),`, `,c.jsx(n.code,{children:`transformValue`}),`, `,c.jsx(n.code,{children:`transformPercent`}),` и `,c.jsx(n.code,{children:`valueDifference`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`HeadroomCalculation`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`calculation.reset()
`})}),`
`,c.jsx(n.h3,{id:`защищённые-члены-и-расширяемость`,children:`Защищённые члены и расширяемость`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly valuePrevious: Ref<number>`}),` — Предыдущая позиция прокрутки в пикселях, сохранённая при последнем вызове `,c.jsx(n.code,{children:`updateValue()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly valueDifference: ComputedRef<number>`}),` — Разница прокрутки, вычисляемая как `,c.jsx(n.code,{children:`valuePrevious.value - value.value`}),` (отрицательная при прокрутке вниз, положительная при прокрутке вверх).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getDisappearsOffset(): number`}),` — Вычисляет ограниченное вертикальное смещение скрытия в пикселях; выполняет ранний выход с возвратом `,c.jsx(n.code,{children:`0`}),` без чтения геометрии элемента, если элемент не смонтирован, `,c.jsx(n.code,{children:`isSticky`}),` равен `,c.jsx(n.code,{children:`false`}),` либо не достигнут `,c.jsx(n.code,{children:`transformThreshold`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`headroomeventitem`,children:`HeadroomEventItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: number`}),` — Текущая позиция прокрутки в пикселях.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disappearsValue: number`}),` — Вычисленное верхнее смещение скрытия в пикселях.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSticky: boolean`}),` — Превышает ли позиция прокрутки `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformThreshold: number`}),` — Нормализованный неотрицательный порог трансформации в пикселях.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformValue: number`}),` — Ограниченное значение прокрутки для трансформации в пикселях.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformPercent: number`}),` — Нормализованный коэффициент трансформации от `,c.jsx(n.code,{children:`0`}),` до `,c.jsx(n.code,{children:`1`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`valueDifference: number`}),` — Разница между предыдущей и текущей позициями прокрутки в пикселях.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};