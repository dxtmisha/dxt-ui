import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/DesignLogicAbstract`}),`
`,c.jsx(t.h1,{id:`designlogicabstract-class`,children:`DesignLogicAbstract Class`}),`
`,c.jsx(t.p,{children:`Abstract orchestrator for component logic dependencies. It captures the current Vue effect scope, stores shared constructor inputs, and lazily creates and caches dependency instances by string key.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy construction`}),` — parameter factories run only on first creation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Scope ownership`}),` — dependency effects belong to the captured active scope.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lifecycle dispatch`}),` — synchronous callbacks are recognized through `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( props: Readonly<P>, element: Ref<E | undefined>, naming: DesignName, components?: DesignComponents<COMP, P>, slots?: SLOTS, emits?: ConstrEmit<EMITS>, constructors?: Partial<CONSTRUCTORS>, hasLifecycle: boolean = true )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<P>`}),` — Input properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<E | undefined>`}),` — Root element ref.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Shared DesignName helper.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`components?: DesignComponents<COMP, P>`}),` — Connected component registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: SLOTS`}),` — Named slot registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: ConstrEmit<EMITS>`}),` — Component event emitter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`constructors?: Partial<CONSTRUCTORS>`}),` — Dependency constructor overrides.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasLifecycle: boolean = true`}),` — Whether to register component lifecycle hooks; defaults to true.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(t.p,{children:[`Generics: E is the root element, COMP the component registry, EMITS the events, SLOTS the slots, P the props, and CONSTRUCTORS the dependency constructor map. Construct during `,c.jsx(t.code,{children:`setup()`}),` or inside an active `,c.jsx(t.code,{children:`effectScope()`}),`. Without an active captured scope or an available constructor, lookup produces `,c.jsx(t.code,{children:`undefined`}),` at runtime despite the declared instance return type. Overrides in `,c.jsx(t.code,{children:`constructors`}),` take precedence over `,c.jsx(t.code,{children:`constructorItems[name].item`}),`. Conditions are watched on component mount; a truthy condition creates a dependency and a false condition does not destroy it. Only mounted Vue components register lifecycle hooks, and `,c.jsx(t.code,{children:`hasLifecycle = false`}),` disables registration. SSR does not invoke client callbacks. Mount callbacks run for existing dependencies, then condition initialization, then the logic callback. Late dependencies mount immediately. Upon initialization, `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` passes its captured `,c.jsx(t.code,{children:`EffectScope`}),` via `,c.jsx(t.code,{children:`setScope()`}),` to every `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` dependency. On unmount, `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` automatically calls `,c.jsx(t.code,{children:`stopAll()`}),` (`,c.jsx(t.code,{children:`stopWatch()`}),`, `,c.jsx(t.code,{children:`stopAnimationFrame()`}),`, and `,c.jsx(t.code,{children:`stopEventAll()`}),`) on every `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` dependency before invoking its `,c.jsx(t.code,{children:`onUnmounted`}),` callback (even when `,c.jsx(t.code,{children:`onUnmounted`}),` is omitted).`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignLogicAbstract, DesignName } from '@dxtmisha/functional'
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
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`dependency-access`,children:`Dependency access`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasInstance<K extends keyof CONSTRUCTORS & string>(name: K): boolean`}),` — Checks whether a dependency instance has already been created and cached.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`getinstance`,children:c.jsx(t.code,{children:`getInstance`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getInstance<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K>`})}),`
`,c.jsxs(t.p,{children:[`Returns a cached dependency or creates it inside the captured active scope. Constructor arguments come from the optional `,c.jsx(t.code,{children:`parameters()`}),` factory. A failed constructor is not cached and can be retried.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: K`}),` — String key of a dependency constructor.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ConstrInstance<CONSTRUCTORS, K>`}),` — Cached or newly created dependency instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const dependency = /* #__PURE__ */ logic?.getInstance('dependency')
`})}),`
`,c.jsxs(t.h3,{id:`guarded-invocation-cancreate`,children:[`Guarded invocation (`,c.jsx(t.code,{children:`canCreate`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callInstance<K, R = void, D = undefined>(name: K, callback: (instance) => R, defaultValue?: D | (() => D)): R | D`}),` — Executes `,c.jsx(t.code,{children:`callback`}),` with the dependency instance when it already exists, has no `,c.jsx(t.code,{children:`canCreate`}),` guard, or `,c.jsx(t.code,{children:`canCreate()`}),` returns `,c.jsx(t.code,{children:`true`}),` (and an active instance is resolved); otherwise returns `,c.jsx(t.code,{children:`defaultValue`}),` or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callInstanceArray<K, T = unknown>(name: K, callback: (instance) => T[]): T[]`}),` — Guarded helper returning `,c.jsx(t.code,{children:`[]`}),` when the dependency cannot be accessed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callInstanceBoolean<K>(name: K, callback: (instance) => boolean): boolean`}),` — Guarded helper returning `,c.jsx(t.code,{children:`false`}),` when the dependency cannot be accessed.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`shorthand-access`,children:`Shorthand access`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`i<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K>`}),` — Delegates to `,c.jsx(t.code,{children:`getInstance()`}),` with the same key and result.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`state`,children:`State`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMounted: Ref<boolean>`}),` — Reactive flag showing whether the component is mounted.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};