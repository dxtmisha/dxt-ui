import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/DesignConstructorAbstract - Базовая логика конструктора`}),`
`,c.jsx(t.h1,{id:`класс-designconstructorabstract`,children:`Класс DesignConstructorAbstract`}),`
`,c.jsxs(t.p,{children:[`Абстрактный конструктор рендеринга Vue: объединяет именование, ссылку на корневой элемент, подключённые компоненты, атрибуты, слоты, экспортируемые данные и вычисляемые классы/стили. Создавайте конкретный подкласс в `,c.jsx(t.code,{children:`setup()`}),` компонента.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Композиция`}),` — классы корня объединяют логику, опции и внешние атрибуты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стили`}),` — объединяются в порядке приоритета: логика, опции, внешние стили.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Слоты`}),` — фрагменты с ключами сохраняют группы слотов и отслеживают замену слотов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( name: string, props: Readonly<P>, options?: ConstrOptions<COMP, EMITS, P> )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Имя компонента, зависимости, слота или маршрута согласно методу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<P>`}),` — Входные свойства.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ConstrOptions<COMP, EMITS, P>`}),` — Параметры настройки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[`Параметры типов: `,c.jsx(t.code,{children:`E`}),` — корневой элемент; `,c.jsx(t.code,{children:`COMP`}),` — реестр компонентов; `,c.jsx(t.code,{children:`EMITS`}),` — события; `,c.jsx(t.code,{children:`EXPOSE`}),` — экспортируемые данные; `,c.jsx(t.code,{children:`SLOTS`}),` — слоты; `,c.jsx(t.code,{children:`CLASSES`}),` — карта классов; `,c.jsx(t.code,{children:`P`}),` — свойства. Реализуйте `,c.jsx(t.code,{children:`initClasses`}),` и `,c.jsx(t.code,{children:`initRender`}),`. Переопределите `,c.jsx(t.code,{children:`initExpose`}),` и `,c.jsx(t.code,{children:`initStyles`}),`, если у компонента есть собственный API или стили. Конструктор сразу инициализирует состояние; вызовите `,c.jsx(t.code,{children:`render()`}),` один раз в `,c.jsx(t.code,{children:`setup()`}),`, чтобы получить функцию рендеринга. `,c.jsx(t.code,{children:`getAttrs()`}),` исключает `,c.jsx(t.code,{children:`class`}),` и `,c.jsx(t.code,{children:`style`}),`. Записи классов опций, кроме `,c.jsx(t.code,{children:`main`}),`, заменяют одноимённые записи логики; `,c.jsx(t.code,{children:`main`}),` нормализуется из всех трёх источников. `,c.jsx(t.code,{children:`expose()`}),` всегда добавляет ссылку на корень как `,c.jsx(t.code,{children:`elementHtml`}),`.`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignConstructorAbstract } from '@dxtmisha/functional'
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
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`атрибуты-и-именование`,children:`Атрибуты и именование`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getAttrs(): ConstrItem`}),` — Возвращает новый объект атрибутов без `,c.jsx(t.code,{children:`class`}),` и `,c.jsx(t.code,{children:`style`}),`.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getKeyClass<K extends keyof CLASSES>(name: K & string)`}),` — Возвращает ключ подэлемента и его текущее вычисляемое значение класса.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getNaming(): DesignName`}),` — Возвращает экземпляр `,c.jsx(t.code,{children:`DesignName`}),` этого конструктора.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`рендеринг-и-внешний-api`,children:`Рендеринг и внешний API`}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`render(): () => VNode | VNode[] | undefined`})}),`
`,c.jsxs(t.p,{children:[`Возвращает функцию рендеринга, делегирующую построение дерева VNode методу `,c.jsx(t.code,{children:`initRender()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`() => VNode | VNode[] | undefined`}),` — Функция рендеринга для `,c.jsx(t.code,{children:`setup()`}),` или `,c.jsx(t.code,{children:`defineRender()`}),` Vue.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const render = /*#__PURE__*/ design.render()
`})}),`
`,c.jsx(t.h4,{id:`expose`,children:c.jsx(t.code,{children:`expose`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`expose(): ConstrExpose<E, EXPOSE>`})}),`
`,c.jsxs(t.p,{children:[`Объединяет данные `,c.jsx(t.code,{children:`initExpose()`}),` со ссылкой на корень `,c.jsx(t.code,{children:`elementHtml`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ConstrExpose<E, EXPOSE>`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`context.expose(design.expose())
`})}),`
`,c.jsx(t.h3,{id:`защищённые-точки-расширения`,children:`Защищённые точки расширения`}),`
`,c.jsx(t.h4,{id:`createlogic`,children:c.jsx(t.code,{children:`createLogic`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`createLogic<Logic>(ItemConstructor: new (...parameters: ConstructorParameters<typeof DesignLogicAbstract<E, COMP, EMITS, SLOTS, P>>) => Logic): Logic`})}),`
`,c.jsx(t.p,{children:`Создаёт экземпляр переданного класса логики с текущими свойствами, ссылкой на элемент, именованием, компонентами, слотами и обработчиком событий.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ItemConstructor`}),` — Класс логики или его замена, переданная вызывающим кодом.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Экземпляр переданного класса.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`this.item = this.createLogic(ItemConstructor)
`})}),`
`,c.jsx(t.h4,{id:`getrootbindings`,children:c.jsx(t.code,{children:`getRootBindings`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getRootBindings(includeRef: boolean = true): ConstrBind`})}),`
`,c.jsxs(t.p,{children:[`Возвращает текущие классы и стили корня с необязательной ссылкой на элемент. Сохраняйте исходный порядок аргументов в `,c.jsx(t.code,{children:`mergeProps`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`includeRef`}),` — `,c.jsx(t.code,{children:`true`}),` → `,c.jsx(t.code,{children:`ref: this.element`}),`, `,c.jsx(t.code,{children:`false`}),` → `,c.jsx(t.code,{children:`class`}),`, `,c.jsx(t.code,{children:`style`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`mergeProps(this.getAttrs(), this.item.binds, this.getRootBindings())
mergeProps(this.getAttrs(), this.getRootBindings(false))
`})}),`
`,c.jsx(t.h4,{id:`initexpose`,children:c.jsx(t.code,{children:`initExpose`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initExpose(): EXPOSE`})}),`
`,c.jsx(t.p,{children:`Переопределите метод для публикации свойств и методов компонента. TypeScript допускает реализацию по умолчанию даже при наличии обязательных полей контракта.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`EXPOSE`}),` — По умолчанию пустой объект.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override initExpose(): { focus: () => void } { return { focus: () => this.element.value?.focus() } }
`})}),`
`,c.jsx(t.h4,{id:`initclasses`,children:c.jsx(t.code,{children:`initClasses`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initClasses(): Partial<CLASSES>`})}),`
`,c.jsx(t.p,{children:`Реализуйте в подклассе для получения карты классов логики перед объединением.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Partial<CLASSES>`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected initClasses(): { main: string } { return { main: 'd1-example' } }
`})}),`
`,c.jsx(t.h4,{id:`initstyles`,children:c.jsx(t.code,{children:`initStyles`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initStyles(): ConstrStyles`})}),`
`,c.jsx(t.p,{children:`Переопределите метод для добавления локальных стилей до применения опций и внешних атрибутов.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ConstrStyles`}),` — По умолчанию пустой объект.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override initStyles(): { color: string } { return { color: 'inherit' } }
`})}),`
`,c.jsx(t.h4,{id:`initrender`,children:c.jsx(t.code,{children:`initRender`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initRender(): VNode | VNode[] | undefined`})}),`
`,c.jsxs(t.p,{children:[`Реализуйте дерево VNode. Результат — один узел, массив или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`VNode | VNode[] | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected initRender(): VNode { return h('div', { ref: this.element }) }
`})}),`
`,c.jsx(t.h4,{id:`initslot`,children:c.jsx(t.code,{children:`initSlot`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initSlot<K extends keyof SLOTS>( name: K, children?: VNode[], props: ConstrItem = {} ): VNode | undefined`})}),`
`,c.jsxs(t.p,{children:[`Рендерит именованный слот как фрагмент с ключом и при необходимости добавляет фрагмент в `,c.jsx(t.code,{children:`children`}),`. Отсутствующий слот возвращает `,c.jsx(t.code,{children:`undefined`}),`, не меняя массив.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: K`}),` — Ключ именованного слота.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`children?: VNode[]`}),` — Дочернее содержимое либо необязательный массив VNode.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: ConstrItem = {}`}),` — Свойства scoped-слота; по умолчанию пустой объект.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`VNode | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const children: VNode[] = []
this.initSlot('default', children, { value: 0 })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};