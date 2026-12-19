import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/HeadroomElement - Менеджер DOM и геометрии прокрутки`}),`
`,c.jsx(n.h1,{id:`класс-headroomelement`,children:`Класс HeadroomElement`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`HeadroomElement`}),` — это `,c.jsx(n.strong,{children:`вспомогательный DOM-класс`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, используемый классами `,c.jsx(n.code,{children:`HeadroomInclude`}),` и `,c.jsx(n.code,{children:`HeadroomCalculation`}),` для определения цели прокрутки (элемент или `,c.jsx(n.code,{children:`window`}),`), измерения геометрии элемента относительно контейнера прокрутки, а также оптимизированного обновления атрибутов `,c.jsx(n.code,{children:`data-headroom*`}),` и пользовательских CSS-свойств с проверкой изменений.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкое определение цели прокрутки`}),` — разрешает `,c.jsx(n.code,{children:`scrollElement`}),` из непустой строки CSS-селектора, `,c.jsx(n.code,{children:`HTMLElement`}),`, `,c.jsx(n.code,{children:`Window`}),` или откатывается к `,c.jsx(n.code,{children:`window`}),`, если значение не задано, является пустой/пробельной строкой или не найдено в DOM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расчёт относительной геометрии`}),` — вычисляет `,c.jsx(n.code,{children:`height`}),` и `,c.jsx(n.code,{children:`top`}),` элемента относительно активного контейнера прокрутки путём вычитания `,c.jsx(n.code,{children:`getScrollElementTop()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обновление DOM с проверкой изменений`}),` — пропускает избыточные записи в `,c.jsx(n.code,{children:`dataset`}),` через `,c.jsx(n.code,{children:`setElementItemDataset`}),` и пропускает запись/удаление неизменившихся CSS-переменных с помощью проверки `,c.jsx(n.code,{children:`getPropertyValue`}),` на каждом кадре прокрутки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CSS-переменные дизайн-токенов`}),` — обновляет пользовательские CSS-свойства с префиксом компонента (`,c.jsx(n.code,{children:`--<name>-sys-top`}),`, `,c.jsx(n.code,{children:`--<name>-sys-threshold`}),`, `,c.jsx(n.code,{children:`--<name>-sys-value`}),`, `,c.jsx(n.code,{children:`--<name>-sys-percent`}),`, `,c.jsx(n.code,{children:`--<name>-sys-difference`}),`) через `,c.jsx(n.code,{children:`DesignName`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация data-атрибутов`}),` — управляет атрибутами `,c.jsx(n.code,{children:`data-headroom`}),` (`,c.jsx(n.code,{children:`'sticky' | 'none'`}),`), `,c.jsx(n.code,{children:`data-headroom-direction`}),` (`,c.jsx(n.code,{children:`'down' | 'up' | 'none'`}),`) и `,c.jsx(n.code,{children:`data-headroom-transform`}),` (положительный порог или удаление) на целевом элементе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цепочки вызовов и расширяемость`}),` — методы обновления возвращают `,c.jsx(n.code,{children:`this`}),` для последовательных DOM-обновлений, а `,c.jsx(n.code,{children:`protected getDirection()`}),` и `,c.jsx(n.code,{children:`protected getSticky()`}),` предоставляют точки переопределения для подклассов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — проверяет `,c.jsx(n.code,{children:`isDomRuntime()`}),` перед откатом к `,c.jsx(n.code,{children:`window`}),` и чтением геометрии контейнера прокрутки, возвращая `,c.jsx(n.code,{children:`undefined`}),` или нулевые метрики при серверном рендеринге.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует DOM-помощник для измерения геометрии Headroom и обновления элемента.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Входные свойства конфигурации headroom (`,c.jsx(n.code,{children:`scrollElement`}),`, `,c.jsx(n.code,{children:`disappears`}),`, `,c.jsx(n.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Реактивная ссылка Vue на целевой HTML-элемент headroom.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Помощник именования БЭМ-классов и CSS-переменных компонента.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`HeadroomElement`}),` — Инициализированный экземпляр DOM-помощника.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`,c.jsx(n.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get eventElement(): ElementOrWindow | undefined`}),` — Разрешает и возвращает цель прослушивания прокрутки (`,c.jsx(n.code,{children:`Element`}),` или `,c.jsx(n.code,{children:`Window`}),`) через `,c.jsx(n.code,{children:`getElementOrWindow`}),`, если `,c.jsx(n.code,{children:`scrollElement`}),` задан и не является пустой или пробельной строкой; откатывается к `,c.jsx(n.code,{children:`window`}),` в DOM-среде, если значение не задано или не найдено; возвращает `,c.jsx(n.code,{children:`undefined`}),` вне DOM-среды.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`получение-элемента-и-геометрии`,children:`Получение элемента и геометрии`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): HTMLElement | undefined`}),` — Возвращает текущий целевой HTML-элемент из `,c.jsx(n.code,{children:`element.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPosition(): HeadroomElementRect`}),` — Возвращает `,c.jsx(n.code,{children:`{ height, top }`}),` для целевого элемента относительно контейнера прокрутки или `,c.jsx(n.code,{children:`{ height: 0, top: 0 }`}),`, если целевой элемент равен `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getScroll(): number`}),` — Возвращает текущее вертикальное смещение прокрутки (`,c.jsx(n.code,{children:`scrollY`}),` для `,c.jsx(n.code,{children:`Window`}),`, `,c.jsx(n.code,{children:`scrollTop`}),` для `,c.jsx(n.code,{children:`Element`}),`) или `,c.jsx(n.code,{children:`0`}),`, если цель недоступна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getScrollElementTop(): number`}),` — Возвращает верхнюю координату пользовательского контейнера прокрутки в пикселях или `,c.jsx(n.code,{children:`0`}),` при прокрутке `,c.jsx(n.code,{children:`window`}),`, для целей без `,c.jsx(n.code,{children:`getBoundingClientRect`}),` либо вне DOM-среды.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`обновление-dom-и-стилей`,children:`Обновление DOM и стилей`}),`
`,c.jsx(n.h4,{id:`updatedata`,children:c.jsx(n.code,{children:`updateData`})}),`
`,c.jsxs(n.p,{children:[`Обновляет атрибуты `,c.jsx(n.code,{children:`data-headroom`}),` (`,c.jsx(n.code,{children:`'sticky' | 'none'`}),`), `,c.jsx(n.code,{children:`data-headroom-direction`}),` (`,c.jsx(n.code,{children:`'down' | 'up' | 'none'`}),`) и `,c.jsx(n.code,{children:`data-headroom-transform`}),` (положительный `,c.jsx(n.code,{children:`transformThreshold`}),` или удаление при `,c.jsx(n.code,{children:`<= 0`}),` либо `,c.jsx(n.code,{children:`NaN`}),`) на целевом HTML-элементе через `,c.jsx(n.code,{children:`setElementItemDataset`}),`, пропуская запись в DOM при неизменных значениях.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Readonly<HeadroomEventItem>`}),` — Вычисленные метрики прокрутки и трансформации headroom.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`HeadroomElement`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroomElement.updateData({
  value: 120,
  disappearsValue: -40,
  isSticky: true,
  transformThreshold: 100,
  transformValue: 100,
  transformPercent: 1,
  valueDifference: -20
})
`})}),`
`,c.jsx(n.h4,{id:`updatedisappears`,children:c.jsx(n.code,{children:`updateDisappears`})}),`
`,c.jsxs(n.p,{children:[`Устанавливает или удаляет пользовательское CSS-свойство `,c.jsx(n.code,{children:`--<name>-sys-top`}),` в зависимости от того, включён ли режим `,c.jsx(n.code,{children:`props.disappears`}),`, пропуская избыточную запись и удаление, если значение встроенного стиля не изменилось.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disappearsValue: number`}),` — Вычисленное верхнее смещение в пикселях.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`HeadroomElement`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroomElement.updateDisappears(-48)
`})}),`
`,c.jsx(n.h4,{id:`updatetransform`,children:c.jsx(n.code,{children:`updateTransform`})}),`
`,c.jsxs(n.p,{children:[`Записывает пользовательские CSS-свойства `,c.jsx(n.code,{children:`--<name>-sys-threshold`}),`, `,c.jsx(n.code,{children:`--<name>-sys-value`}),`, `,c.jsx(n.code,{children:`--<name>-sys-percent`}),` и `,c.jsx(n.code,{children:`--<name>-sys-difference`}),` в стили целевого элемента только при изменении их значений.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Readonly<HeadroomEventItem>`}),` — Вычисленные метрики прокрутки и трансформации headroom.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`HeadroomElement`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroomElement.updateTransform({
  value: 50,
  disappearsValue: 0,
  isSticky: true,
  transformThreshold: 100,
  transformValue: 50,
  transformPercent: 0.5,
  valueDifference: -50
})
`})}),`
`,c.jsx(n.h3,{id:`защищённые-вспомогательные-методы`,children:`Защищённые вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getDirection(valueDifference: number): 'down' | 'up' | 'none'`}),` — Преобразует разницу смещения прокрутки в `,c.jsx(n.code,{children:`'down'`}),` (`,c.jsx(n.code,{children:`< 0`}),`), `,c.jsx(n.code,{children:`'up'`}),` (`,c.jsx(n.code,{children:`> 0`}),`) или `,c.jsx(n.code,{children:`'none'`}),` (`,c.jsx(n.code,{children:`0`}),` / `,c.jsx(n.code,{children:`NaN`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getSticky(isSticky: boolean): 'sticky' | 'none'`}),` — Преобразует булев флаг прилипания в `,c.jsx(n.code,{children:`'sticky'`}),` или `,c.jsx(n.code,{children:`'none'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`headroomelementrect`,children:`HeadroomElementRect`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`height: number`}),` — Высота элемента в пикселях.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`top: number`}),` — Верхнее смещение элемента относительно контейнера прокрутки в пикселях.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};