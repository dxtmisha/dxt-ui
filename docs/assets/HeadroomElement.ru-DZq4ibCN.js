import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/HeadroomElement - Менеджер DOM и геометрии прокрутки`}),`
`,c.jsx(t.h1,{id:`класс-headroomelement`,children:`Класс HeadroomElement`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`HeadroomElement`}),` — это `,c.jsx(t.strong,{children:`вспомогательный DOM-класс`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, используемый классами `,c.jsx(t.code,{children:`HeadroomInclude`}),` и `,c.jsx(t.code,{children:`HeadroomCalculation`}),` для определения цели прокрутки (элемент или `,c.jsx(t.code,{children:`window`}),`), измерения геометрии элемента относительно контейнера прокрутки, а также оптимизированного обновления атрибутов `,c.jsx(t.code,{children:`data-headroom*`}),` и пользовательских CSS-свойств с проверкой изменений.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкое определение цели прокрутки`}),` — разрешает `,c.jsx(t.code,{children:`scrollElement`}),` из непустой строки CSS-селектора, `,c.jsx(t.code,{children:`HTMLElement`}),`, `,c.jsx(t.code,{children:`Window`}),` или откатывается к `,c.jsx(t.code,{children:`window`}),`, если значение не задано, является пустой/пробельной строкой или не найдено в DOM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расчёт относительной геометрии`}),` — вычисляет `,c.jsx(t.code,{children:`height`}),` и `,c.jsx(t.code,{children:`top`}),` элемента относительно активного контейнера прокрутки путём вычитания `,c.jsx(t.code,{children:`getScrollElementTop()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обновление DOM с проверкой изменений`}),` — пропускает избыточные записи в `,c.jsx(t.code,{children:`dataset`}),` через `,c.jsx(t.code,{children:`setElementItemDataset`}),` и пропускает запись/удаление неизменившихся CSS-переменных с помощью проверки `,c.jsx(t.code,{children:`getPropertyValue`}),` на каждом кадре прокрутки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CSS-переменные дизайн-токенов`}),` — обновляет пользовательские CSS-свойства с префиксом компонента (`,c.jsx(t.code,{children:`--<name>-sys-top`}),`, `,c.jsx(t.code,{children:`--<name>-sys-threshold`}),`, `,c.jsx(t.code,{children:`--<name>-sys-value`}),`, `,c.jsx(t.code,{children:`--<name>-sys-percent`}),`, `,c.jsx(t.code,{children:`--<name>-sys-difference`}),`) через `,c.jsx(t.code,{children:`DesignName`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация data-атрибутов`}),` — управляет атрибутами `,c.jsx(t.code,{children:`data-headroom`}),` (`,c.jsx(t.code,{children:`'sticky' | 'none'`}),`), `,c.jsx(t.code,{children:`data-headroom-direction`}),` (`,c.jsx(t.code,{children:`'down' | 'up' | 'none'`}),`) и `,c.jsx(t.code,{children:`data-headroom-transform`}),` (положительный порог или удаление) на целевом элементе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цепочки вызовов и расширяемость`}),` — методы обновления возвращают `,c.jsx(t.code,{children:`this`}),` для последовательных DOM-обновлений, а `,c.jsx(t.code,{children:`protected getDirection()`}),` и `,c.jsx(t.code,{children:`protected getSticky()`}),` предоставляют точки переопределения для подклассов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — проверяет `,c.jsx(t.code,{children:`isDomRuntime()`}),` перед откатом к `,c.jsx(t.code,{children:`window`}),` и чтением геометрии контейнера прокрутки, возвращая `,c.jsx(t.code,{children:`undefined`}),` или нулевые метрики при серверном рендеринге.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует DOM-помощник для измерения геометрии Headroom и обновления элемента.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Входные свойства конфигурации headroom (`,c.jsx(t.code,{children:`scrollElement`}),`, `,c.jsx(t.code,{children:`disappears`}),`, `,c.jsx(t.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Реактивная ссылка Vue на целевой HTML-элемент headroom.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Помощник именования БЭМ-классов и CSS-переменных компонента.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`HeadroomElement`}),` — Инициализированный экземпляр DOM-помощника.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { HeadroomElement } from '@dxtmisha/constructor'

const element = ref<HTMLElement>()
const naming = new DesignName('d1.headroom')
const headroomElement = new HeadroomElement(
  { disappears: true, transformThreshold: 100 },
  element,
  naming
)
`})}),`
`,c.jsx(t.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get eventElement(): ElementOrWindow | undefined`}),` — Разрешает и возвращает цель прослушивания прокрутки (`,c.jsx(t.code,{children:`Element`}),` или `,c.jsx(t.code,{children:`Window`}),`) через `,c.jsx(t.code,{children:`getElementOrWindow`}),`, если `,c.jsx(t.code,{children:`scrollElement`}),` задан и не является пустой или пробельной строкой; откатывается к `,c.jsx(t.code,{children:`window`}),` в DOM-среде, если значение не задано или не найдено; возвращает `,c.jsx(t.code,{children:`undefined`}),` вне DOM-среды.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`получение-элемента-и-геометрии`,children:`Получение элемента и геометрии`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): HTMLElement | undefined`}),` — Возвращает текущий целевой HTML-элемент из `,c.jsx(t.code,{children:`element.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPosition(): HeadroomElementRect`}),` — Возвращает `,c.jsx(t.code,{children:`{ height, top }`}),` для целевого элемента относительно контейнера прокрутки или `,c.jsx(t.code,{children:`{ height: 0, top: 0 }`}),`, если целевой элемент равен `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getScroll(): number`}),` — Возвращает текущее вертикальное смещение прокрутки (`,c.jsx(t.code,{children:`scrollY`}),` для `,c.jsx(t.code,{children:`Window`}),`, `,c.jsx(t.code,{children:`scrollTop`}),` для `,c.jsx(t.code,{children:`Element`}),`) или `,c.jsx(t.code,{children:`0`}),`, если цель недоступна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getScrollElementTop(): number`}),` — Возвращает верхнюю координату пользовательского контейнера прокрутки в пикселях или `,c.jsx(t.code,{children:`0`}),` при прокрутке `,c.jsx(t.code,{children:`window`}),`, для целей без `,c.jsx(t.code,{children:`getBoundingClientRect`}),` либо вне DOM-среды.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`обновление-dom-и-стилей`,children:`Обновление DOM и стилей`}),`
`,c.jsx(t.h4,{id:`updatedata`,children:c.jsx(t.code,{children:`updateData`})}),`
`,c.jsxs(t.p,{children:[`Обновляет атрибуты `,c.jsx(t.code,{children:`data-headroom`}),` (`,c.jsx(t.code,{children:`'sticky' | 'none'`}),`), `,c.jsx(t.code,{children:`data-headroom-direction`}),` (`,c.jsx(t.code,{children:`'down' | 'up' | 'none'`}),`) и `,c.jsx(t.code,{children:`data-headroom-transform`}),` (положительный `,c.jsx(t.code,{children:`transformThreshold`}),` или удаление при `,c.jsx(t.code,{children:`<= 0`}),` либо `,c.jsx(t.code,{children:`NaN`}),`) на целевом HTML-элементе через `,c.jsx(t.code,{children:`setElementItemDataset`}),`, пропуская запись в DOM при неизменных значениях.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Readonly<HeadroomEventItem>`}),` — Вычисленные метрики прокрутки и трансформации headroom.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`HeadroomElement`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroomElement.updateData({
  value: 120,
  disappearsValue: -40,
  isSticky: true,
  transformThreshold: 100,
  transformValue: 100,
  transformPercent: 1,
  valueDifference: -20
})
`})}),`
`,c.jsx(t.h4,{id:`updatedisappears`,children:c.jsx(t.code,{children:`updateDisappears`})}),`
`,c.jsxs(t.p,{children:[`Устанавливает или удаляет пользовательское CSS-свойство `,c.jsx(t.code,{children:`--<name>-sys-top`}),` в зависимости от того, включён ли режим `,c.jsx(t.code,{children:`props.disappears`}),`, пропуская избыточную запись и удаление, если значение встроенного стиля не изменилось.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disappearsValue: number`}),` — Вычисленное верхнее смещение в пикселях.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`HeadroomElement`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroomElement.updateDisappears(-48)
`})}),`
`,c.jsx(t.h4,{id:`updatetransform`,children:c.jsx(t.code,{children:`updateTransform`})}),`
`,c.jsxs(t.p,{children:[`Записывает пользовательские CSS-свойства `,c.jsx(t.code,{children:`--<name>-sys-threshold`}),`, `,c.jsx(t.code,{children:`--<name>-sys-value`}),`, `,c.jsx(t.code,{children:`--<name>-sys-percent`}),` и `,c.jsx(t.code,{children:`--<name>-sys-difference`}),` в стили целевого элемента только при изменении их значений.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Readonly<HeadroomEventItem>`}),` — Вычисленные метрики прокрутки и трансформации headroom.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`HeadroomElement`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroomElement.updateTransform({
  value: 50,
  disappearsValue: 0,
  isSticky: true,
  transformThreshold: 100,
  transformValue: 50,
  transformPercent: 0.5,
  valueDifference: -50
})
`})}),`
`,c.jsx(t.h3,{id:`защищённые-вспомогательные-методы`,children:`Защищённые вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDirection(valueDifference: number): 'down' | 'up' | 'none'`}),` — Преобразует разницу смещения прокрутки в `,c.jsx(t.code,{children:`'down'`}),` (`,c.jsx(t.code,{children:`< 0`}),`), `,c.jsx(t.code,{children:`'up'`}),` (`,c.jsx(t.code,{children:`> 0`}),`) или `,c.jsx(t.code,{children:`'none'`}),` (`,c.jsx(t.code,{children:`0`}),` / `,c.jsx(t.code,{children:`NaN`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getSticky(isSticky: boolean): 'sticky' | 'none'`}),` — Преобразует булев флаг прилипания в `,c.jsx(t.code,{children:`'sticky'`}),` или `,c.jsx(t.code,{children:`'none'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`headroomelementrect`,children:`HeadroomElementRect`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height: number`}),` — Высота элемента в пикселях.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`top: number`}),` — Верхнее смещение элемента относительно контейнера прокрутки в пикселях.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};