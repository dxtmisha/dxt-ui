import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/DesignConstructorAbstract - Base Constructor Logic`}),`
`,c.jsx(t.h1,{id:`designconstructorabstract-class`,children:`DesignConstructorAbstract Class`}),`
`,c.jsxs(t.p,{children:[`Abstract Vue rendering constructor combining naming, a root element ref, optional connected components, attrs, slots, exposed data, and computed class/style composition. Instantiate a concrete subclass during component `,c.jsx(t.code,{children:`setup()`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Composition`}),` — root classes combine logic, options and external attrs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Styles`}),` — logic, options and external styles merge in that precedence order.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Slots`}),` — keyed fragments preserve slot groups and reactive slot replacement.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( name: string, props: Readonly<P>, options?: ConstrOptions<COMP, EMITS, P> )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Component, dependency, slot or route name according to the method.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<P>`}),` — Input properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ConstrOptions<COMP, EMITS, P>`}),` — Configuration options.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(t.p,{children:[`Generic parameters: `,c.jsx(t.code,{children:`E`}),` is the root element; `,c.jsx(t.code,{children:`COMP`}),` the component registry; `,c.jsx(t.code,{children:`EMITS`}),` events; `,c.jsx(t.code,{children:`EXPOSE`}),` exposed data; `,c.jsx(t.code,{children:`SLOTS`}),` slots; `,c.jsx(t.code,{children:`CLASSES`}),` class map; `,c.jsx(t.code,{children:`P`}),` props. Implement `,c.jsx(t.code,{children:`initClasses`}),` and `,c.jsx(t.code,{children:`initRender`}),`. Override `,c.jsx(t.code,{children:`initExpose`}),` and `,c.jsx(t.code,{children:`initStyles`}),` when the component provides its own API or styles. The constructor initializes state directly; call `,c.jsx(t.code,{children:`render()`}),` once during `,c.jsx(t.code,{children:`setup()`}),` to obtain the render function. `,c.jsx(t.code,{children:`getAttrs()`}),` excludes `,c.jsx(t.code,{children:`class`}),` and `,c.jsx(t.code,{children:`style`}),`. Non-root class entries from options replace matching logic entries; `,c.jsx(t.code,{children:`main`}),` is normalized from all three sources. `,c.jsx(t.code,{children:`expose()`}),` always adds the root ref as `,c.jsx(t.code,{children:`elementHtml`}),`.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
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
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`attributes-and-naming`,children:`Attributes and naming`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getAttrs(): ConstrItem`}),` — Returns a new attribute object without `,c.jsx(t.code,{children:`class`}),` and `,c.jsx(t.code,{children:`style`}),`.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getKeyClass<K extends keyof CLASSES>(name: K & string)`}),` — Returns a sub-element key and its current computed class entry.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getNaming(): DesignName`}),` — Returns this constructor’s `,c.jsx(t.code,{children:`DesignName`}),` instance.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`rendering-and-exposure`,children:`Rendering and exposure`}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`render(): () => VNode | VNode[] | undefined`})}),`
`,c.jsxs(t.p,{children:[`Returns a render function delegating VNode tree construction to `,c.jsx(t.code,{children:`initRender()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`() => VNode | VNode[] | undefined`}),` — Render function for Vue `,c.jsx(t.code,{children:`setup()`}),` or `,c.jsx(t.code,{children:`defineRender()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const render = /*#__PURE__*/ design.render()
`})}),`
`,c.jsx(t.h4,{id:`expose`,children:c.jsx(t.code,{children:`expose`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`expose(): ConstrExpose<E, EXPOSE>`})}),`
`,c.jsxs(t.p,{children:[`Combines `,c.jsx(t.code,{children:`initExpose()`}),` data with the root ref under `,c.jsx(t.code,{children:`elementHtml`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ConstrExpose<E, EXPOSE>`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`context.expose(design.expose())
`})}),`
`,c.jsx(t.h3,{id:`protected-extension-points`,children:`Protected extension points`}),`
`,c.jsx(t.h4,{id:`createlogic`,children:c.jsx(t.code,{children:`createLogic`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`createLogic<Logic>(ItemConstructor: new (...parameters: ConstructorParameters<typeof DesignLogicAbstract<E, COMP, EMITS, SLOTS, P>>) => Logic): Logic`})}),`
`,c.jsx(t.p,{children:`Creates the supplied logic class with the current props, element, naming, components, slots and emitter.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ItemConstructor`}),` — Logic class or a replacement supplied by the caller.`]}),`
`]}),`
`,c.jsx(t.p,{children:`An instance of the supplied class.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`this.item = this.createLogic(ItemConstructor)
`})}),`
`,c.jsx(t.h4,{id:`getrootbindings`,children:c.jsx(t.code,{children:`getRootBindings`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getRootBindings(includeRef: boolean = true): ConstrBind`})}),`
`,c.jsxs(t.p,{children:[`Returns the current root classes and styles with an optional element reference. Keep the original order of arguments in `,c.jsx(t.code,{children:`mergeProps`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`includeRef`}),` — `,c.jsx(t.code,{children:`true`}),` → `,c.jsx(t.code,{children:`ref: this.element`}),`, `,c.jsx(t.code,{children:`false`}),` → `,c.jsx(t.code,{children:`class`}),`, `,c.jsx(t.code,{children:`style`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`mergeProps(this.getAttrs(), this.item.binds, this.getRootBindings())
mergeProps(this.getAttrs(), this.getRootBindings(false))
`})}),`
`,c.jsx(t.h4,{id:`initexpose`,children:c.jsx(t.code,{children:`initExpose`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initExpose(): EXPOSE`})}),`
`,c.jsx(t.p,{children:`Override this method for component-specific properties and methods. TypeScript allows the default even when the contract requires members.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`EXPOSE`}),` — An empty object by default.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override initExpose(): { focus: () => void } { return { focus: () => this.element.value?.focus() } }
`})}),`
`,c.jsx(t.h4,{id:`initclasses`,children:c.jsx(t.code,{children:`initClasses`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initClasses(): Partial<CLASSES>`})}),`
`,c.jsx(t.p,{children:`Implement in a subclass to return the logic class map before merging.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Partial<CLASSES>`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected initClasses(): { main: string } { return { main: 'd1-example' } }
`})}),`
`,c.jsx(t.h4,{id:`initstyles`,children:c.jsx(t.code,{children:`initStyles`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initStyles(): ConstrStyles`})}),`
`,c.jsx(t.p,{children:`Override this method to add local styles before options and external attributes.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ConstrStyles`}),` — An empty object by default.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override initStyles(): { color: string } { return { color: 'inherit' } }
`})}),`
`,c.jsx(t.h4,{id:`initrender`,children:c.jsx(t.code,{children:`initRender`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initRender(): VNode | VNode[] | undefined`})}),`
`,c.jsxs(t.p,{children:[`Implement the VNode tree. The result may be one node, an array, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`VNode | VNode[] | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected initRender(): VNode { return h('div', { ref: this.element }) }
`})}),`
`,c.jsx(t.h4,{id:`initslot`,children:c.jsx(t.code,{children:`initSlot`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initSlot<K extends keyof SLOTS>( name: K, children?: VNode[], props: ConstrItem = {} ): VNode | undefined`})}),`
`,c.jsxs(t.p,{children:[`Renders a named slot as a keyed fragment and optionally appends that fragment to `,c.jsx(t.code,{children:`children`}),`. Missing slots return `,c.jsx(t.code,{children:`undefined`}),` without modifying the array.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: K`}),` — Named slot key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`children?: VNode[]`}),` — Child content or an optional VNode accumulator.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: ConstrItem = {}`}),` — Scoped-slot properties; defaults to an empty object.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`VNode | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const children: VNode[] = []
this.initSlot('default', children, { value: 0 })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};