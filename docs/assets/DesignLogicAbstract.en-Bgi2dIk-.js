import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/DesignLogicAbstract`}),`
`,c.jsx(n.h1,{id:`designlogicabstract-class`,children:`DesignLogicAbstract Class`}),`
`,c.jsx(n.p,{children:`Abstract orchestrator for component logic dependencies. It captures the current Vue effect scope, stores shared constructor inputs, and lazily creates and caches dependency instances by string key.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy construction`}),` — parameter factories run only on first creation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scope ownership`}),` — dependency effects belong to the captured active scope.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lifecycle dispatch`}),` — synchronous callbacks are recognized through `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( props: Readonly<P>, element: Ref<E | undefined>, naming: DesignName, components?: DesignComponents<COMP, P>, slots?: SLOTS, emits?: ConstrEmit<EMITS>, constructors?: Partial<CONSTRUCTORS>, hasLifecycle: boolean = true )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<P>`}),` — Input properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<E | undefined>`}),` — Root element ref.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Shared DesignName helper.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components?: DesignComponents<COMP, P>`}),` — Connected component registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: SLOTS`}),` — Named slot registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: ConstrEmit<EMITS>`}),` — Component event emitter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`constructors?: Partial<CONSTRUCTORS>`}),` — Dependency constructor overrides.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasLifecycle: boolean = true`}),` — Whether to register component lifecycle hooks; defaults to true.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[`Generics: E is the root element, COMP the component registry, EMITS the events, SLOTS the slots, P the props, and CONSTRUCTORS the dependency constructor map. Construct during `,c.jsx(n.code,{children:`setup()`}),` or inside an active `,c.jsx(n.code,{children:`effectScope()`}),`. Without an active captured scope or an available constructor, lookup produces `,c.jsx(n.code,{children:`undefined`}),` at runtime despite the declared instance return type. Overrides in `,c.jsx(n.code,{children:`constructors`}),` take precedence over `,c.jsx(n.code,{children:`constructorItems[name].item`}),`. Conditions are watched on component mount; a truthy condition creates a dependency and a false condition does not destroy it. Only mounted Vue components register lifecycle hooks, and `,c.jsx(n.code,{children:`hasLifecycle = false`}),` disables registration. SSR does not invoke client callbacks. Mount callbacks run for existing dependencies, then condition initialization, then the logic callback. Late dependencies mount immediately. Upon initialization, `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` passes its captured `,c.jsx(n.code,{children:`EffectScope`}),` via `,c.jsx(n.code,{children:`setScope()`}),` to every `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` dependency. On unmount, `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` automatically calls `,c.jsx(n.code,{children:`stopAll()`}),` (`,c.jsx(n.code,{children:`stopWatch()`}),`, `,c.jsx(n.code,{children:`stopAnimationFrame()`}),`, and `,c.jsx(n.code,{children:`stopEventAll()`}),`) on every `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` dependency before invoking its `,c.jsx(n.code,{children:`onUnmounted`}),` callback (even when `,c.jsx(n.code,{children:`onUnmounted`}),` is omitted).`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignLogicAbstract, DesignName } from '@dxtmisha/functional'
import { effectScope, ref } from 'vue'

class Dependency {}

class Logic extends DesignLogicAbstract<
  HTMLElement, {}, {}, {}, {}, { dependency: typeof Dependency }
> {
  protected readonly constructorItems = { dependency: { item: Dependency } }

  constructor() {
    super({}, ref<HTMLElement>(), new DesignName('d1.example'))
  }
}

const scope = /* #__PURE__ */ effectScope()
const logic = /* #__PURE__ */ scope.run(() => new Logic())
const dependency = /* #__PURE__ */ logic?.getInstance('dependency')
scope.stop()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`dependency-access`,children:`Dependency access`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasInstance<K extends keyof CONSTRUCTORS & string>(name: K): boolean`}),` — Checks whether a dependency instance has already been created and cached.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`getinstance`,children:c.jsx(n.code,{children:`getInstance`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getInstance<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K>`})}),`
`,c.jsxs(n.p,{children:[`Returns a cached dependency or creates it inside the captured active scope. Constructor arguments come from the optional `,c.jsx(n.code,{children:`parameters()`}),` factory. A failed constructor is not cached and can be retried.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K`}),` — String key of a dependency constructor.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ConstrInstance<CONSTRUCTORS, K>`}),` — Cached or newly created dependency instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const dependency = /* #__PURE__ */ logic?.getInstance('dependency')
`})}),`
`,c.jsxs(n.h3,{id:`guarded-invocation-cancreate`,children:[`Guarded invocation (`,c.jsx(n.code,{children:`canCreate`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callInstance<K, R = void, D = undefined>(name: K, callback: (instance) => R, defaultValue?: D | (() => D)): R | D`}),` — Executes `,c.jsx(n.code,{children:`callback`}),` with the dependency instance when it already exists, has no `,c.jsx(n.code,{children:`canCreate`}),` guard, or `,c.jsx(n.code,{children:`canCreate()`}),` returns `,c.jsx(n.code,{children:`true`}),` (and an active instance is resolved); otherwise returns `,c.jsx(n.code,{children:`defaultValue`}),` or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callInstanceArray<K, T = unknown>(name: K, callback: (instance) => T[]): T[]`}),` — Guarded helper returning `,c.jsx(n.code,{children:`[]`}),` when the dependency cannot be accessed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callInstanceBoolean<K>(name: K, callback: (instance) => boolean): boolean`}),` — Guarded helper returning `,c.jsx(n.code,{children:`false`}),` when the dependency cannot be accessed.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`shorthand-access`,children:`Shorthand access`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`i<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K>`}),` — Delegates to `,c.jsx(n.code,{children:`getInstance()`}),` with the same key and result.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`state`,children:`State`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMounted: Ref<boolean>`}),` — Reactive flag showing whether the component is mounted.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};