import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ScrollToXInclude - Помощник горизонтальной прокрутки колесом мыши`}),`
`,c.jsx(t.h1,{id:`класс-scrolltoxinclude`,children:`Класс ScrollToXInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ScrollToXInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` преобразует вертикальную прокрутку колесом мыши (`,c.jsx(t.code,{children:`deltaY`}),`) в горизонтальное смещение `,c.jsx(t.code,{children:`scrollLeft`}),` целевого контейнера, учитывая CSS-свойство `,c.jsx(t.code,{children:`scroll-snap-type: x mandatory`}),` и декларативную привязку событий Vue.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Декларативная непассивная привязка `,c.jsx(t.code,{children:`onWheel`})]}),` — возвращает `,c.jsx(t.code,{children:`{ onWheel: this.onScrollToX }`}),` через `,c.jsx(t.code,{children:`binds`}),`, благодаря чему Vue автоматически управляет добавлением и снятием слушателя без утечек памяти и с поддержкой `,c.jsx(t.code,{children:`event.preventDefault()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита жестов тачпада и масштабирования`}),` — автоматически пропускает жест pinch-to-zoom (`,c.jsx(t.code,{children:`event.ctrlKey`}),`) и нативный горизонтальный скролл тачпада (`,c.jsx(t.code,{children:`event.deltaX !== 0`}),`), не мешая масштабированию страницы и нативному 2D-скроллу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Освобождение вертикального скролла на границах`}),` — проверяет наличие горизонтального переполнения (`,c.jsx(t.code,{children:`scrollWidth > clientWidth`}),`) и границы (`,c.jsx(t.code,{children:`0`}),` и `,c.jsx(t.code,{children:`scrollWidth - clientWidth`}),`), передавая вертикальную прокрутку родителю на краях контейнера.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Совместимость со `,c.jsx(t.code,{children:`scroll-snap`})]}),` — проверяет вычисленный `,c.jsx(t.code,{children:`scrollSnapType`}),` через `,c.jsx(t.code,{children:`getComputedStyle`}),` под защитой `,c.jsx(t.code,{children:`isDomRuntime()`}),` и отключает перехват при `,c.jsx(t.code,{children:`'x mandatory'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Гибкая передача элемента (`,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),`)`]}),` — поддерживает Vue `,c.jsx(t.code,{children:`Ref<HTMLElement | undefined>`}),`, прямой `,c.jsx(t.code,{children:`HTMLElement`}),` и функцию-геттер через `,c.jsx(t.code,{children:`executeFunctionRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стабильный привязанный обработчик`}),` — объявляет `,c.jsx(t.code,{children:`onScrollToX`}),` как `,c.jsx(t.code,{children:`readonly`}),` стрелочную функцию, сохраняя стабильность ссылки между рендерами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — не вызывает браузерные API во время серверного рендеринга.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует горизонтальную прокрутку колесом мыши для целевого прокручиваемого контейнера.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefOrNormalOrFunction<HTMLElement | undefined>`}),` — Целевой прокручиваемый `,c.jsx(t.code,{children:`HTMLElement`}),`, Vue `,c.jsx(t.code,{children:`Ref`}),` или функция-геттер.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ScrollToXInclude`}),` — Инициализированный экземпляр помощника горизонтальной прокрутки.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { ScrollToXInclude } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const scrollToX = new ScrollToXInclude(container)
`})}),`
`,c.jsx(t.h3,{id:`привязка-и-обработка-событий`,children:`Привязка и обработка событий`}),`
`,c.jsx(t.h4,{id:`binds`,children:c.jsx(t.code,{children:`binds`})}),`
`,c.jsxs(t.p,{children:[`Геттер, возвращающий объект VNode-привязок для подключения непассивного обработчика `,c.jsx(t.code,{children:`onWheel`}),` к прокручиваемому контейнеру.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ConstrBind`}),` — Объект `,c.jsx(t.code,{children:`{ onWheel: this.onScrollToX }`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const binds = scrollToX.binds
`})}),`
`,c.jsx(t.h4,{id:`onscrolltox`,children:c.jsx(t.code,{children:`onScrollToX`})}),`
`,c.jsxs(t.p,{children:[`Привязанный обработчик события `,c.jsx(t.code,{children:`wheel`}),`. Когда элемент доступен, `,c.jsx(t.code,{children:`event.ctrlKey === false`}),`, `,c.jsx(t.code,{children:`event.deltaX === 0`}),`, `,c.jsx(t.code,{children:`event.deltaY !== 0`}),`, `,c.jsx(t.code,{children:`scrollSnapType !== 'x mandatory'`}),` и контейнер не упёрся в границу, вызывает `,c.jsx(t.code,{children:`event.preventDefault()`}),` и увеличивает `,c.jsx(t.code,{children:`element.scrollLeft`}),` на `,c.jsx(t.code,{children:`Number(event.deltaY)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event: WheelEvent`}),` — Нативное событие колеса мыши браузера.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`scrollToX.onScrollToX(wheelEvent)
`})}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ScrollToXInclude`}),` подключается в конструкторе `,c.jsx(t.code,{children:`HorizontalScroll`}),` через `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrBind, type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};