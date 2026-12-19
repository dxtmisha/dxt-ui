import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/ScrollToXInclude - Помощник горизонтальной прокрутки колесом мыши`}),`
`,c.jsx(n.h1,{id:`класс-scrolltoxinclude`,children:`Класс ScrollToXInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ScrollToXInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` преобразует вертикальную прокрутку колесом мыши (`,c.jsx(n.code,{children:`deltaY`}),`) в горизонтальное смещение `,c.jsx(n.code,{children:`scrollLeft`}),` целевого контейнера, учитывая CSS-свойство `,c.jsx(n.code,{children:`scroll-snap-type: x mandatory`}),` и декларативную привязку событий Vue.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Декларативная непассивная привязка `,c.jsx(n.code,{children:`onWheel`})]}),` — возвращает `,c.jsx(n.code,{children:`{ onWheel: this.onScrollToX }`}),` через `,c.jsx(n.code,{children:`binds`}),`, благодаря чему Vue автоматически управляет добавлением и снятием слушателя без утечек памяти и с поддержкой `,c.jsx(n.code,{children:`event.preventDefault()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита жестов тачпада и масштабирования`}),` — автоматически пропускает жест pinch-to-zoom (`,c.jsx(n.code,{children:`event.ctrlKey`}),`) и нативный горизонтальный скролл тачпада (`,c.jsx(n.code,{children:`event.deltaX !== 0`}),`), не мешая масштабированию страницы и нативному 2D-скроллу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Освобождение вертикального скролла на границах`}),` — проверяет наличие горизонтального переполнения (`,c.jsx(n.code,{children:`scrollWidth > clientWidth`}),`) и границы (`,c.jsx(n.code,{children:`0`}),` и `,c.jsx(n.code,{children:`scrollWidth - clientWidth`}),`), передавая вертикальную прокрутку родителю на краях контейнера.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Совместимость со `,c.jsx(n.code,{children:`scroll-snap`})]}),` — проверяет вычисленный `,c.jsx(n.code,{children:`scrollSnapType`}),` через `,c.jsx(n.code,{children:`getComputedStyle`}),` под защитой `,c.jsx(n.code,{children:`isDomRuntime()`}),` и отключает перехват при `,c.jsx(n.code,{children:`'x mandatory'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Гибкая передача элемента (`,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),`)`]}),` — поддерживает Vue `,c.jsx(n.code,{children:`Ref<HTMLElement | undefined>`}),`, прямой `,c.jsx(n.code,{children:`HTMLElement`}),` и функцию-геттер через `,c.jsx(n.code,{children:`executeFunctionRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стабильный привязанный обработчик`}),` — объявляет `,c.jsx(n.code,{children:`onScrollToX`}),` как `,c.jsx(n.code,{children:`readonly`}),` стрелочную функцию, сохраняя стабильность ссылки между рендерами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — не вызывает браузерные API во время серверного рендеринга.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует горизонтальную прокрутку колесом мыши для целевого прокручиваемого контейнера.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: RefOrNormalOrFunction<HTMLElement | undefined>`}),` — Целевой прокручиваемый `,c.jsx(n.code,{children:`HTMLElement`}),`, Vue `,c.jsx(n.code,{children:`Ref`}),` или функция-геттер.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ScrollToXInclude`}),` — Инициализированный экземпляр помощника горизонтальной прокрутки.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { ScrollToXInclude } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const scrollToX = new ScrollToXInclude(container)
`})}),`
`,c.jsx(n.h3,{id:`привязка-и-обработка-событий`,children:`Привязка и обработка событий`}),`
`,c.jsx(n.h4,{id:`binds`,children:c.jsx(n.code,{children:`binds`})}),`
`,c.jsxs(n.p,{children:[`Геттер, возвращающий объект VNode-привязок для подключения непассивного обработчика `,c.jsx(n.code,{children:`onWheel`}),` к прокручиваемому контейнеру.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ConstrBind`}),` — Объект `,c.jsx(n.code,{children:`{ onWheel: this.onScrollToX }`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const binds = scrollToX.binds
`})}),`
`,c.jsx(n.h4,{id:`onscrolltox`,children:c.jsx(n.code,{children:`onScrollToX`})}),`
`,c.jsxs(n.p,{children:[`Привязанный обработчик события `,c.jsx(n.code,{children:`wheel`}),`. Когда элемент доступен, `,c.jsx(n.code,{children:`event.ctrlKey === false`}),`, `,c.jsx(n.code,{children:`event.deltaX === 0`}),`, `,c.jsx(n.code,{children:`event.deltaY !== 0`}),`, `,c.jsx(n.code,{children:`scrollSnapType !== 'x mandatory'`}),` и контейнер не упёрся в границу, вызывает `,c.jsx(n.code,{children:`event.preventDefault()`}),` и увеличивает `,c.jsx(n.code,{children:`element.scrollLeft`}),` на `,c.jsx(n.code,{children:`Number(event.deltaY)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event: WheelEvent`}),` — Нативное событие колеса мыши браузера.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`scrollToX.onScrollToX(wheelEvent)
`})}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ScrollToXInclude`}),` подключается в конструкторе `,c.jsx(n.code,{children:`HorizontalScroll`}),` через `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrBind, type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { ScrollToXInclude } from '@dxtmisha/constructor'

export class CustomHorizontalScroll extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    scroll: {
      item: ScrollToXInclude,
      parameters: () => [this.element]
    }
  }

  get binds(): ConstrBind {
    return this.i('scroll').binds
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};