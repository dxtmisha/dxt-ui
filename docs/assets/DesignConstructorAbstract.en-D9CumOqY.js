import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/DesignConstructorAbstract - Base Constructor Logic`}),`
`,c.jsx(n.h1,{id:`designconstructorabstract-class`,children:`DesignConstructorAbstract Class`}),`
`,c.jsxs(n.p,{children:[`Abstract Vue rendering constructor combining naming, a root element ref, optional connected components, attrs, slots, exposed data, and computed class/style composition. Instantiate a concrete subclass during component `,c.jsx(n.code,{children:`setup()`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Composition`}),` — root classes combine logic, options and external attrs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Styles`}),` — logic, options and external styles merge in that precedence order.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Slots`}),` — keyed fragments preserve slot groups and reactive slot replacement.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( name: string, props: Readonly<P>, options?: ConstrOptions<COMP, EMITS, P> )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Component, dependency, slot or route name according to the method.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<P>`}),` — Input properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ConstrOptions<COMP, EMITS, P>`}),` — Configuration options.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[`Generic parameters: `,c.jsx(n.code,{children:`E`}),` is the root element; `,c.jsx(n.code,{children:`COMP`}),` the component registry; `,c.jsx(n.code,{children:`EMITS`}),` events; `,c.jsx(n.code,{children:`EXPOSE`}),` exposed data; `,c.jsx(n.code,{children:`SLOTS`}),` slots; `,c.jsx(n.code,{children:`CLASSES`}),` class map; `,c.jsx(n.code,{children:`P`}),` props. Implement `,c.jsx(n.code,{children:`initExpose`}),`, `,c.jsx(n.code,{children:`initClasses`}),`, `,c.jsx(n.code,{children:`initStyles`}),` and `,c.jsx(n.code,{children:`initRender`}),`. The constructor initializes state directly; call `,c.jsx(n.code,{children:`render()`}),` once during `,c.jsx(n.code,{children:`setup()`}),` to obtain the render function. `,c.jsx(n.code,{children:`getAttrs()`}),` excludes `,c.jsx(n.code,{children:`class`}),` and `,c.jsx(n.code,{children:`style`}),`. Non-root class entries from options replace matching logic entries; `,c.jsx(n.code,{children:`main`}),` is normalized from all three sources. `,c.jsx(n.code,{children:`expose()`}),` always adds the root ref as `,c.jsx(n.code,{children:`elementHtml`}),`.`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignConstructorAbstract } from '@dxtmisha/functional'
import { defineComponent, h, type VNode } from 'vue'

class ExampleDesign extends DesignConstructorAbstract<
  HTMLElement, {}, {}, {}, {}, { main: string }, {}
> {
  constructor() { super('d1.example', {}) }
  protected initExpose(): {} { return {} }
  protected initClasses(): { main: string } { return { main: 'd1-example' } }
  protected initStyles(): {} { return {} }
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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`attributes-and-naming`,children:`Attributes and naming`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getAttrs(): ConstrItem`}),` — Returns a new attribute object without `,c.jsx(n.code,{children:`class`}),` and `,c.jsx(n.code,{children:`style`}),`.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getKeyClass<K extends keyof CLASSES>(name: K & string)`}),` — Returns a sub-element key and its current computed class entry.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getNaming(): DesignName`}),` — Returns this constructor’s `,c.jsx(n.code,{children:`DesignName`}),` instance.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`rendering-and-exposure`,children:`Rendering and exposure`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`render(): () => VNode | VNode[] | undefined`})}),`
`,c.jsxs(n.p,{children:[`Returns a render function delegating VNode tree construction to `,c.jsx(n.code,{children:`initRender()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`() => VNode | VNode[] | undefined`}),` — Render function for Vue `,c.jsx(n.code,{children:`setup()`}),` or `,c.jsx(n.code,{children:`defineRender()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const render = /*#__PURE__*/ design.render()
`})}),`
`,c.jsx(n.h4,{id:`expose`,children:c.jsx(n.code,{children:`expose`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`expose(): ConstrExpose<E, EXPOSE>`})}),`
`,c.jsxs(n.p,{children:[`Combines `,c.jsx(n.code,{children:`initExpose()`}),` data with the root ref under `,c.jsx(n.code,{children:`elementHtml`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ConstrExpose<E, EXPOSE>`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`context.expose(design.expose())
`})}),`
`,c.jsx(n.h3,{id:`protected-extension-points`,children:`Protected extension points`}),`
`,c.jsx(n.h4,{id:`initexpose`,children:c.jsx(n.code,{children:`initExpose`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initExpose(): EXPOSE`})}),`
`,c.jsx(n.p,{children:`Implement in a subclass to return the externally exposed data.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`EXPOSE`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected initExpose(): {} { return {} }
`})}),`
`,c.jsx(n.h4,{id:`initclasses`,children:c.jsx(n.code,{children:`initClasses`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initClasses(): Partial<CLASSES>`})}),`
`,c.jsx(n.p,{children:`Implement in a subclass to return the logic class map before merging.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Partial<CLASSES>`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected initClasses(): { main: string } { return { main: 'd1-example' } }
`})}),`
`,c.jsx(n.h4,{id:`initstyles`,children:c.jsx(n.code,{children:`initStyles`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initStyles(): ConstrStyles`})}),`
`,c.jsx(n.p,{children:`Implement in a subclass to return styles before options and attrs are applied.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ConstrStyles`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected initStyles(): {} { return {} }
`})}),`
`,c.jsx(n.h4,{id:`initrender`,children:c.jsx(n.code,{children:`initRender`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initRender(): VNode | VNode[] | undefined`})}),`
`,c.jsxs(n.p,{children:[`Implement the VNode tree. The result may be one node, an array, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`VNode | VNode[] | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected initRender(): VNode { return h('div', { ref: this.element }) }
`})}),`
`,c.jsx(n.h4,{id:`initslot`,children:c.jsx(n.code,{children:`initSlot`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initSlot<K extends keyof SLOTS>( name: K, children?: VNode[], props: ConstrItem = {} ): VNode | undefined`})}),`
`,c.jsxs(n.p,{children:[`Renders a named slot as a keyed fragment and optionally appends that fragment to `,c.jsx(n.code,{children:`children`}),`. Missing slots return `,c.jsx(n.code,{children:`undefined`}),` without modifying the array.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K`}),` — Named slot key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: VNode[]`}),` — Child content or an optional VNode accumulator.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: ConstrItem = {}`}),` — Scoped-slot properties; defaults to an empty object.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`VNode | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const children: VNode[] = []
this.initSlot('default', children, { value: 0 })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};