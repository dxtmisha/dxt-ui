import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/DesignConstructorAbstract - Базовая логика конструктора`}),`
`,c.jsx(n.h1,{id:`класс-designconstructorabstract`,children:`Класс DesignConstructorAbstract`}),`
`,c.jsxs(n.p,{children:[`Абстрактный конструктор рендеринга Vue: объединяет именование, ссылку на корневой элемент, подключённые компоненты, атрибуты, слоты, экспортируемые данные и вычисляемые классы/стили. Создавайте конкретный подкласс в `,c.jsx(n.code,{children:`setup()`}),` компонента.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Композиция`}),` — классы корня объединяют логику, опции и внешние атрибуты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стили`}),` — объединяются в порядке приоритета: логика, опции, внешние стили.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Слоты`}),` — фрагменты с ключами сохраняют группы слотов и отслеживают замену слотов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( name: string, props: Readonly<P>, options?: ConstrOptions<COMP, EMITS, P> )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Имя компонента, зависимости, слота или маршрута согласно методу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<P>`}),` — Входные свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ConstrOptions<COMP, EMITS, P>`}),` — Параметры настройки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[`Параметры типов: `,c.jsx(n.code,{children:`E`}),` — корневой элемент; `,c.jsx(n.code,{children:`COMP`}),` — реестр компонентов; `,c.jsx(n.code,{children:`EMITS`}),` — события; `,c.jsx(n.code,{children:`EXPOSE`}),` — экспортируемые данные; `,c.jsx(n.code,{children:`SLOTS`}),` — слоты; `,c.jsx(n.code,{children:`CLASSES`}),` — карта классов; `,c.jsx(n.code,{children:`P`}),` — свойства. Реализуйте `,c.jsx(n.code,{children:`initClasses`}),` и `,c.jsx(n.code,{children:`initRender`}),`. Переопределите `,c.jsx(n.code,{children:`initExpose`}),` и `,c.jsx(n.code,{children:`initStyles`}),`, если у компонента есть собственный API или стили. Конструктор сразу инициализирует состояние; вызовите `,c.jsx(n.code,{children:`render()`}),` один раз в `,c.jsx(n.code,{children:`setup()`}),`, чтобы получить функцию рендеринга. `,c.jsx(n.code,{children:`getAttrs()`}),` исключает `,c.jsx(n.code,{children:`class`}),` и `,c.jsx(n.code,{children:`style`}),`. Записи классов опций, кроме `,c.jsx(n.code,{children:`main`}),`, заменяют одноимённые записи логики; `,c.jsx(n.code,{children:`main`}),` нормализуется из всех трёх источников. `,c.jsx(n.code,{children:`expose()`}),` всегда добавляет ссылку на корень как `,c.jsx(n.code,{children:`elementHtml`}),`.`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignConstructorAbstract } from '@dxtmisha/functional'
import { defineComponent, h, type VNode } from 'vue'

class ExampleDesign extends DesignConstructorAbstract<
  HTMLElement, {}, {}, {}, {}, { main: string }, {}
> {
  constructor() { super('d1.example', {}) }
  protected initClasses(): { main: string } { return { main: 'd1-example' } }
  protected initRender(): VNode {
    return h('div', {
      ...this.getAttrs(),
      ref: this.element,
      class: this.classes?.value.main,
      style: this.styles?.value
    })
  }
}

const Example = /*#__PURE__*/ defineComponent({
  inheritAttrs: false,
  setup(_props, context) {
    const design = new ExampleDesign()
    context.expose(design.expose())
    return design.render()
  }
})
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`атрибуты-и-именование`,children:`Атрибуты и именование`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getAttrs(): ConstrItem`}),` — Возвращает новый объект атрибутов без `,c.jsx(n.code,{children:`class`}),` и `,c.jsx(n.code,{children:`style`}),`.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getKeyClass<K extends keyof CLASSES>(name: K & string)`}),` — Возвращает ключ подэлемента и его текущее вычисляемое значение класса.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getNaming(): DesignName`}),` — Возвращает экземпляр `,c.jsx(n.code,{children:`DesignName`}),` этого конструктора.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`рендеринг-и-внешний-api`,children:`Рендеринг и внешний API`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`render(): () => VNode | VNode[] | undefined`})}),`
`,c.jsxs(n.p,{children:[`Возвращает функцию рендеринга, делегирующую построение дерева VNode методу `,c.jsx(n.code,{children:`initRender()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`() => VNode | VNode[] | undefined`}),` — Функция рендеринга для `,c.jsx(n.code,{children:`setup()`}),` или `,c.jsx(n.code,{children:`defineRender()`}),` Vue.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const render = /*#__PURE__*/ design.render()
`})}),`
`,c.jsx(n.h4,{id:`expose`,children:c.jsx(n.code,{children:`expose`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`expose(): ConstrExpose<E, EXPOSE>`})}),`
`,c.jsxs(n.p,{children:[`Объединяет данные `,c.jsx(n.code,{children:`initExpose()`}),` со ссылкой на корень `,c.jsx(n.code,{children:`elementHtml`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ConstrExpose<E, EXPOSE>`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`context.expose(design.expose())
`})}),`
`,c.jsx(n.h3,{id:`защищённые-точки-расширения`,children:`Защищённые точки расширения`}),`
`,c.jsx(n.h4,{id:`createlogic`,children:c.jsx(n.code,{children:`createLogic`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`createLogic<Logic>(ItemConstructor: new (...parameters: ConstructorParameters<typeof DesignLogicAbstract<E, COMP, EMITS, SLOTS, P>>) => Logic): Logic`})}),`
`,c.jsx(n.p,{children:`Создаёт экземпляр переданного класса логики с текущими свойствами, ссылкой на элемент, именованием, компонентами, слотами и обработчиком событий.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ItemConstructor`}),` — Класс логики или его замена, переданная вызывающим кодом.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Экземпляр переданного класса.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`this.item = this.createLogic(ItemConstructor)
`})}),`
`,c.jsx(n.h4,{id:`getrootbindings`,children:c.jsx(n.code,{children:`getRootBindings`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getRootBindings(includeRef: boolean = true): ConstrBind`})}),`
`,c.jsxs(n.p,{children:[`Возвращает текущие классы и стили корня с необязательной ссылкой на элемент. Сохраняйте исходный порядок аргументов в `,c.jsx(n.code,{children:`mergeProps`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`includeRef`}),` — `,c.jsx(n.code,{children:`true`}),` → `,c.jsx(n.code,{children:`ref: this.element`}),`, `,c.jsx(n.code,{children:`false`}),` → `,c.jsx(n.code,{children:`class`}),`, `,c.jsx(n.code,{children:`style`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`mergeProps(this.getAttrs(), this.item.binds, this.getRootBindings())
mergeProps(this.getAttrs(), this.getRootBindings(false))
`})}),`
`,c.jsx(n.h4,{id:`initexpose`,children:c.jsx(n.code,{children:`initExpose`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initExpose(): EXPOSE`})}),`
`,c.jsx(n.p,{children:`Переопределите метод для публикации свойств и методов компонента. TypeScript допускает реализацию по умолчанию даже при наличии обязательных полей контракта.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`EXPOSE`}),` — По умолчанию пустой объект.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override initExpose(): { focus: () => void } { return { focus: () => this.element.value?.focus() } }
`})}),`
`,c.jsx(n.h4,{id:`initclasses`,children:c.jsx(n.code,{children:`initClasses`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initClasses(): Partial<CLASSES>`})}),`
`,c.jsx(n.p,{children:`Реализуйте в подклассе для получения карты классов логики перед объединением.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Partial<CLASSES>`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected initClasses(): { main: string } { return { main: 'd1-example' } }
`})}),`
`,c.jsx(n.h4,{id:`initstyles`,children:c.jsx(n.code,{children:`initStyles`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initStyles(): ConstrStyles`})}),`
`,c.jsx(n.p,{children:`Переопределите метод для добавления локальных стилей до применения опций и внешних атрибутов.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ConstrStyles`}),` — По умолчанию пустой объект.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override initStyles(): { color: string } { return { color: 'inherit' } }
`})}),`
`,c.jsx(n.h4,{id:`initrender`,children:c.jsx(n.code,{children:`initRender`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initRender(): VNode | VNode[] | undefined`})}),`
`,c.jsxs(n.p,{children:[`Реализуйте дерево VNode. Результат — один узел, массив или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`VNode | VNode[] | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected initRender(): VNode { return h('div', { ref: this.element }) }
`})}),`
`,c.jsx(n.h4,{id:`initslot`,children:c.jsx(n.code,{children:`initSlot`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initSlot<K extends keyof SLOTS>( name: K, children?: VNode[], props: ConstrItem = {} ): VNode | undefined`})}),`
`,c.jsxs(n.p,{children:[`Рендерит именованный слот как фрагмент с ключом и при необходимости добавляет фрагмент в `,c.jsx(n.code,{children:`children`}),`. Отсутствующий слот возвращает `,c.jsx(n.code,{children:`undefined`}),`, не меняя массив.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K`}),` — Ключ именованного слота.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: VNode[]`}),` — Дочернее содержимое либо необязательный массив VNode.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: ConstrItem = {}`}),` — Свойства scoped-слота; по умолчанию пустой объект.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`VNode | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const children: VNode[] = []
this.initSlot('default', children, { value: 0 })
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};