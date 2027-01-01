import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f,s,z as o}from"./blocks-C1quEkYq.js";import{n as a,t as u}from"./storybook-BUGJd5Xg.js";import{n as l,r,t as d}from"./ComponentStorageOutlet.stories-CabDSGnQ.js";function i(n){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:l}),`
`,m.jsx(u,{name:`ComponentStorageOutlet`,description:`Dynamic component storage outlet`,story:d}),`
`,m.jsxs(t.p,{children:[`Wrapperless dynamic Vue 3 outlet component that resolves a registered component from `,m.jsx(t.code,{children:`ComponentStorage`}),` by its logical `,m.jsx(t.code,{children:`name`}),`, merges registered default properties with incoming `,m.jsx(t.code,{children:`props`}),` and fallthrough attributes (`,m.jsx(t.code,{children:`$attrs`}),`), forwards all slots, and renders directly without introducing extra DOM wrapper nodes.`]}),`
`,m.jsxs(t.p,{children:[`When `,m.jsx(t.code,{children:`name`}),` is omitted, empty, or not registered in `,m.jsx(t.code,{children:`ComponentStorage`}),`, `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),` renders its `,m.jsx(t.code,{children:`default`}),` slot as a fallback. It is SSR-safe and exposes typed access to the underlying component instance or DOM element via `,m.jsx(t.code,{children:`getElement()`}),`.`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Key Features:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Dynamic component lookup by logical `,m.jsx(t.code,{children:`name`}),` from the shared `,m.jsx(t.code,{children:`ComponentStorage`}),` registry`]}),`
`,m.jsxs(t.li,{children:[`Zero wrapper elements in the rendered DOM (`,m.jsx(t.code,{children:`inheritAttrs: false`}),`)`]}),`
`,m.jsxs(t.li,{children:[`Automatic merging of stored default properties, explicit `,m.jsx(t.code,{children:`props`}),`, classes, styles, and event listeners via Vue `,m.jsx(t.code,{children:`mergeProps`})]}),`
`,m.jsx(t.li,{children:`Full forwarding of default, named, and scoped slots to the resolved component`}),`
`,m.jsxs(t.li,{children:[`Safe fallback rendering of the `,m.jsx(t.code,{children:`default`}),` slot when a component is missing or `,m.jsx(t.code,{children:`name`}),` is unset`]}),`
`,m.jsxs(t.li,{children:[`Typed access to the mounted component instance or root DOM element via `,m.jsx(t.code,{children:`getElement<T>()`})]}),`
`,m.jsx(t.li,{children:`Full SSR compatibility without browser-only globals`}),`
`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsx(t.li,{children:`Decoupling reusable feature packages (such as CMS or form modules) from a concrete UI component library`}),`
`,m.jsxs(t.li,{children:[`Swapping design-system implementations or appearance presets globally through `,m.jsx(t.code,{children:`ComponentStorage`})]}),`
`,m.jsx(t.li,{children:`Providing graceful fallback markup when an optional plugin or theme component is not registered`}),`
`]}),`
`,m.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,m.jsxs(t.p,{children:[`Register components in `,m.jsx(t.code,{children:`ComponentStorage`}),` at application startup and render them declaratively by `,m.jsx(t.code,{children:`name`}),` using `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),`.`]}),`
`,m.jsx(c,{code:`
<script setup lang="ts">
import { ComponentStorage, ComponentStorageOutlet } from '@dxtmisha/functional'
import MyButton from './MyButton.vue'

ComponentStorage.add('button-primary', MyButton, {
appearance: 'primary'
})
<\/script>

<template>
<ComponentStorageOutlet
  name="button-primary"
  class="submit-button"
  :props="{ label: 'Save' }"
  @click="handleSave"
/>
</template>
`,language:`html`}),`
`,m.jsx(t.h2,{id:`component-resolution-and-properties`,children:`Component Resolution and Properties`}),`
`,m.jsxs(t.p,{children:[m.jsx(t.code,{children:`ComponentStorageOutlet`}),` looks up `,m.jsx(t.code,{children:`name`}),` in `,m.jsx(t.code,{children:`ComponentStorage`}),`, merges stored default properties with the explicit `,m.jsx(t.code,{children:`props`}),` object via `,m.jsx(t.code,{children:`toBind`}),`, and then merges the result with fallthrough attributes (`,m.jsx(t.code,{children:`$attrs`}),`) using Vue `,m.jsx(t.code,{children:`mergeProps`}),`.`]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`name`}),` — Logical component name registered in `,m.jsx(t.code,{children:`ComponentStorage`}),`. When omitted or unregistered, the outlet renders the fallback `,m.jsx(t.code,{children:`default`}),` slot.`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`props`}),` — Runtime property object merged on top of the default properties stored for `,m.jsx(t.code,{children:`name`}),`.`]}),`
`]}),`
`,m.jsx(c,{code:`
<script setup lang="ts">
import { ref } from 'vue'
import { ComponentStorageOutlet, type ComponentStorageOutletExpose } from '@dxtmisha/functional'

const inputOutlet = ref<ComponentStorageOutletExpose<{ toFocus: () => void }>>()

const focusInput = (): void => {
inputOutlet.value?.getElement()?.toFocus()
}
<\/script>

<template>
<ComponentStorageOutlet
  ref="inputOutlet"
  name="input"
  data-testid="email-field"
  :props="{
    type: 'email',
    required: true
  }"
/>
</template>
`,language:`html`}),`
`,m.jsx(t.h2,{id:`fallback-rendering-and-slot-forwarding`,children:`Fallback Rendering and Slot Forwarding`}),`
`,m.jsxs(t.p,{children:[`All slots passed to `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),` (default, named, and scoped) are forwarded directly to the resolved component. If `,m.jsx(t.code,{children:`name`}),` does not match any registered entry in `,m.jsx(t.code,{children:`ComponentStorage`}),`, the `,m.jsx(t.code,{children:`default`}),` slot renders directly in place as fallback content.`]}),`
`,m.jsx(c,{code:`
<template>
<ComponentStorageOutlet name="custom-card" :props="{ title: 'Overview' }">
  <template #header="{ title }">
    <h2>{{ title }}</h2>
  </template>

  <p>Rendered inside the resolved card, or shown as fallback when unregistered.</p>
</ComponentStorageOutlet>
</template>
`,language:`html`}),`
`,m.jsx(t.h2,{id:`data-types`,children:`Data Types`}),`
`,m.jsx(t.p,{children:m.jsxs(t.strong,{children:[m.jsx(t.code,{children:`ComponentStorageOutletProps`}),`:`]})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`name?: string`}),` — Registered component name in `,m.jsx(t.code,{children:`ComponentStorage`}),`.`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`props?: ConstrItem`}),` — Additional properties passed to the resolved component.`]}),`
`]}),`
`,m.jsx(t.p,{children:m.jsxs(t.strong,{children:[m.jsx(t.code,{children:`ComponentStorageOutletExpose<ElementType = Element>`}),`:`]})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`getElement<T = ElementType>(): T | undefined`}),` — Returns the resolved component instance or DOM element.`]}),`
`]}),`
`,m.jsx(t.h2,{id:`expose`,children:`Expose`}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`getElement<T = Element>(): T | undefined`}),` — Returns the resolved component instance or root DOM element, or `,m.jsx(t.code,{children:`undefined`}),` when unmounted or rendering fallback content.`]}),`
`]}),`
`,m.jsx(t.h2,{id:`slots`,children:`Slots`}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`default(props: ConstrItem): VNode[]`}),` — Default slot forwarded to the resolved component, or rendered directly as fallback when no component is resolved.`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`[key: string](props: ConstrItem): VNode[]`}),` — Any named or scoped slot forwarded directly to the resolved component.`]}),`
`]})]})}function p(n={}){let{wrapper:t}={...o(),...n.components};return t?m.jsx(t,{...n,children:m.jsx(i,{...n})}):i(n)}var m;function h(){return(h=n((()=>{m=e(),t(),f(),a(),r()})))()}h();export{p as default};