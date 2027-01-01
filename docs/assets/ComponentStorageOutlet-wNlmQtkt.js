import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f,s}from"./blocks-umuVUz35.js";import{n as o,t as u}from"./storybook-CgyWwr21.js";import{n as l,r,t as d}from"./ComponentStorageOutlet.stories-DjXqbrWq.js";function a(e){let n={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:l}),`
`,m.jsx(u,{name:`ComponentStorageOutlet`,description:`Dynamic component storage outlet`,story:d}),`
`,m.jsxs(n.p,{children:[`Wrapperless dynamic Vue 3 outlet component that resolves a registered component from `,m.jsx(n.code,{children:`ComponentStorage`}),` by its logical `,m.jsx(n.code,{children:`name`}),`, merges registered default properties with incoming `,m.jsx(n.code,{children:`props`}),` and fallthrough attributes (`,m.jsx(n.code,{children:`$attrs`}),`), forwards all slots, and renders directly without introducing extra DOM wrapper nodes.`]}),`
`,m.jsxs(n.p,{children:[`When `,m.jsx(n.code,{children:`name`}),` is omitted, empty, or not registered in `,m.jsx(n.code,{children:`ComponentStorage`}),`, `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),` renders its `,m.jsx(n.code,{children:`default`}),` slot as a fallback. It is SSR-safe and exposes typed access to the underlying component instance or DOM element via `,m.jsx(n.code,{children:`getElement()`}),`.`]}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Key Features:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Dynamic component lookup by logical `,m.jsx(n.code,{children:`name`}),` from the shared `,m.jsx(n.code,{children:`ComponentStorage`}),` registry`]}),`
`,m.jsxs(n.li,{children:[`Zero wrapper elements in the rendered DOM (`,m.jsx(n.code,{children:`inheritAttrs: false`}),`)`]}),`
`,m.jsxs(n.li,{children:[`Automatic merging of stored default properties, explicit `,m.jsx(n.code,{children:`props`}),`, classes, styles, and event listeners via Vue `,m.jsx(n.code,{children:`mergeProps`})]}),`
`,m.jsx(n.li,{children:`Full forwarding of default, named, and scoped slots to the resolved component`}),`
`,m.jsxs(n.li,{children:[`Safe fallback rendering of the `,m.jsx(n.code,{children:`default`}),` slot when a component is missing or `,m.jsx(n.code,{children:`name`}),` is unset`]}),`
`,m.jsxs(n.li,{children:[`Typed access to the mounted component instance or root DOM element via `,m.jsx(n.code,{children:`getElement<T>()`})]}),`
`,m.jsx(n.li,{children:`Full SSR compatibility without browser-only globals`}),`
`]}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsx(n.li,{children:`Decoupling reusable feature packages (such as CMS or form modules) from a concrete UI component library`}),`
`,m.jsxs(n.li,{children:[`Swapping design-system implementations or appearance presets globally through `,m.jsx(n.code,{children:`ComponentStorage`})]}),`
`,m.jsx(n.li,{children:`Providing graceful fallback markup when an optional plugin or theme component is not registered`}),`
`]}),`
`,m.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,m.jsxs(n.p,{children:[`Register components in `,m.jsx(n.code,{children:`ComponentStorage`}),` at application startup and render them declaratively by `,m.jsx(n.code,{children:`name`}),` using `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),`.`]}),`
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
`,m.jsx(n.h2,{id:`component-resolution-and-properties`,children:`Component Resolution and Properties`}),`
`,m.jsxs(n.p,{children:[m.jsx(n.code,{children:`ComponentStorageOutlet`}),` looks up `,m.jsx(n.code,{children:`name`}),` in `,m.jsx(n.code,{children:`ComponentStorage`}),`, merges stored default properties with the explicit `,m.jsx(n.code,{children:`props`}),` object via `,m.jsx(n.code,{children:`toBind`}),`, and then merges the result with fallthrough attributes (`,m.jsx(n.code,{children:`$attrs`}),`) using Vue `,m.jsx(n.code,{children:`mergeProps`}),`.`]}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`name`}),` — Logical component name registered in `,m.jsx(n.code,{children:`ComponentStorage`}),`. When omitted or unregistered, the outlet renders the fallback `,m.jsx(n.code,{children:`default`}),` slot.`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`props`}),` — Runtime property object merged on top of the default properties stored for `,m.jsx(n.code,{children:`name`}),`.`]}),`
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
`,m.jsx(n.h2,{id:`fallback-rendering-and-slot-forwarding`,children:`Fallback Rendering and Slot Forwarding`}),`
`,m.jsxs(n.p,{children:[`All slots passed to `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),` (default, named, and scoped) are forwarded directly to the resolved component. If `,m.jsx(n.code,{children:`name`}),` does not match any registered entry in `,m.jsx(n.code,{children:`ComponentStorage`}),`, the `,m.jsx(n.code,{children:`default`}),` slot renders directly in place as fallback content.`]}),`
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
`,m.jsx(n.h2,{id:`data-types`,children:`Data Types`}),`
`,m.jsx(n.p,{children:m.jsxs(n.strong,{children:[m.jsx(n.code,{children:`ComponentStorageOutletProps`}),`:`]})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`name?: string`}),` — Registered component name in `,m.jsx(n.code,{children:`ComponentStorage`}),`.`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`props?: ConstrItem`}),` — Additional properties passed to the resolved component.`]}),`
`]}),`
`,m.jsx(n.p,{children:m.jsxs(n.strong,{children:[m.jsx(n.code,{children:`ComponentStorageOutletExpose<ElementType = Element>`}),`:`]})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`getElement<T = ElementType>(): T | undefined`}),` — Returns the resolved component instance or DOM element.`]}),`
`]}),`
`,m.jsx(n.h2,{id:`expose`,children:`Expose`}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`getElement<T = Element>(): T | undefined`}),` — Returns the resolved component instance or root DOM element, or `,m.jsx(n.code,{children:`undefined`}),` when unmounted or rendering fallback content.`]}),`
`]}),`
`,m.jsx(n.h2,{id:`slots`,children:`Slots`}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`default(props: ConstrItem): VNode[]`}),` — Default slot forwarded to the resolved component, or rendered directly as fallback when no component is resolved.`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`[key: string](props: ConstrItem): VNode[]`}),` — Any named or scoped slot forwarded directly to the resolved component.`]}),`
`]})]})}function p(e={}){let{wrapper:n}={...i(),...e.components};return n?m.jsx(n,{...e,children:m.jsx(a,{...e})}):a(e)}var m;function h(){return(h=e((()=>{m=t(),n(),f(),o(),r()})))()}h();export{p as default};