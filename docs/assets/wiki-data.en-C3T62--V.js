import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/4. Wiki Data Configuration`}),`
`,c.jsx(t.h1,{id:`wiki-data-configuration`,children:`Wiki Data Configuration`}),`
`,c.jsxs(t.p,{children:[`To manage demo data and Storybook arguments within a specific project (e.g., `,c.jsx(t.code,{children:`d1`}),`), the `,c.jsx(t.code,{children:`src/wiki/wiki.ts`}),` file is used. This file allows you to supplement or override global Wiki settings defined in the main `,c.jsx(t.code,{children:`@dxtmisha/wiki`}),` package.`]}),`
`,c.jsx(t.h3,{id:`why-is-this-needed`,children:`Why is this needed?`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`wiki.ts`}),` file serves as the central configuration point for:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Overriding global default values for Storybook arguments (e.g., button text or icons).`}),`
`,c.jsx(t.li,{children:`Configuring selection lists (options) for project-specific resources.`}),`
`,c.jsx(t.li,{children:`Adding unique demo data not included in the base library.`}),`
`]}),`
`,c.jsx(t.h3,{id:`how-to-work-with-the-file`,children:`How to work with the file`}),`
`,c.jsxs(t.p,{children:[`In each component package (e.g., `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`), the `,c.jsx(t.code,{children:`src/wiki/wiki.ts`}),` file exports an object of type `,c.jsx(t.code,{children:`StorybookArgsToList`}),`. This object imports the base `,c.jsx(t.code,{children:`wiki`}),` data items and modifies them as needed.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { StorybookControl, StorybookCategory, type StorybookArgsToList } from '@dxtmisha/wiki'
import { wiki } from '@dxtmisha/wiki/media'

export const wikiD1: StorybookArgsToList = {
  // 1. Inheritance: Overriding existing argument 'image.value'
  'image.value': {
    ...wiki['image.value'],
    options: {
      ...wiki['image.value']?.options,
      value: 'mail-01'
    }
  },

  // 2. New Parameter: Creating a completely new property
  'my.new.parameter': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.technical,
      description: 'Description of a completely new parameter not in the base',
      value: 'Default Value'
    }
  }
}
`})}),`
`,c.jsx(t.h2,{id:`naming-conventions`,children:`Naming Conventions`}),`
`,c.jsxs(t.p,{children:[`The choice of key name in the `,c.jsx(t.code,{children:`wiki`}),` object determines the scope of the settings:`]}),`
`,c.jsx(t.h4,{id:`global-properties`,children:`Global Properties`}),`
`,c.jsxs(t.p,{children:[`If the key consists only of the property name (e.g., `,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`size`}),`, `,c.jsx(t.code,{children:`text`}),`), the settings are considered `,c.jsx(t.strong,{children:`global`}),`. They are automatically applied to all components in the system that have that property. This is useful for defining uniform descriptions or control types for the entire library.`]}),`
`,c.jsx(t.h4,{id:`specific-properties`,children:`Specific Properties`}),`
`,c.jsxs(t.p,{children:[`If the key contains a dot, it is interpreted as `,c.jsx(t.code,{children:`[ComponentName].[PropertyName]`}),` (e.g., `,c.jsx(t.code,{children:`button.size`}),`, `,c.jsx(t.code,{children:`input.value`}),`).`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Settings are applied `,c.jsx(t.strong,{children:`only to the specified component`}),`.`]}),`
`,c.jsx(t.li,{children:`These values take precedence over global settings.`}),`
`,c.jsx(t.li,{children:`Allows defining unique behavior or default values for a specific element without affecting others.`}),`
`]}),`
`,c.jsx(t.h2,{id:`data-type-structure`,children:`Data Type Structure`}),`
`,c.jsxs(t.p,{children:[`To correctly configure the `,c.jsx(t.code,{children:`wiki.ts`}),` file, it is important to understand the structure of the types used. Below is a detailed description of the main `,c.jsx(t.code,{children:`StorybookArgsToList`}),` type and its components.`]}),`
`,c.jsx(t.h3,{id:`storybookargstolist`,children:c.jsx(t.code,{children:`StorybookArgsToList`})}),`
`,c.jsxs(t.p,{children:[`This is a record type (`,c.jsx(t.code,{children:`Record`}),`) used for argument configuration.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Key`}),`: Argument name (string).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Value`}),`: An object of type `,c.jsx(t.code,{children:`StorybookArgsToItem`}),`.`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`storybookargstoitem`,children:c.jsx(t.code,{children:`StorybookArgsToItem`})}),`
`,c.jsx(t.p,{children:`Describes the configuration of a specific Storybook control.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: StorybookControl`}),` — defines the interface type for controlling the value (text field, toggle, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: StorybookArgsToOptionsByType`}),` — an object for advanced behavior and display settings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDemo?: boolean`}),` — indicates that the parameter is for demonstration purposes only.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`demo?: any`}),` — demonstration data that will be substituted into examples.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`demoOptions?: Record<string, any>`}),` — additional demo options for the item.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hide?: boolean`}),` — allows hiding the parameter from the argument table if it is purely technical.`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`storybookargstooptionsbytype`,children:c.jsx(t.code,{children:`StorybookArgsToOptionsByType`})}),`
`,c.jsx(t.p,{children:`An object for configuring argument metadata and constraints.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category?: StorybookCategory`}),` — category name for grouping in the table (use values from the `,c.jsx(t.code,{children:`StorybookCategory`}),` enum).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: StorybookControl | string | string[]`}),` — data type or target control type (e.g., `,c.jsx(t.code,{children:`'string'`}),`, `,c.jsx(t.code,{children:`['string', 'File']`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: string | number | boolean`}),` — default value displayed in documentation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: any`}),` — current value of the argument.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description?: StorybookArgsToDescription`}),` (`,c.jsx(t.code,{children:`string | Record<string, string>`}),`) — property description. Can be a string or an object with language translations (`,c.jsx(t.code,{children:`en`}),`, `,c.jsx(t.code,{children:`ru`}),`, `,c.jsx(t.code,{children:`vi`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: (string | number)[] | Record<string, string>`}),` — list of available options for selection (relevant for `,c.jsx(t.code,{children:`select`}),` control type).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min?: number`}),` / `,c.jsx(t.code,{children:`max?: number`}),` — minimum and maximum values for numeric controls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`order?: number`}),` — numeric index for sorting arguments in the list.`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`enums`,children:`Enums`}),`
`,c.jsx(t.h4,{id:`storybookcontrol`,children:c.jsx(t.code,{children:`StorybookControl`})}),`
`,c.jsx(t.p,{children:`Defines the visual type of the control:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text`}),` — text field.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string`}),` — string input field.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`number`}),` — numeric input.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`boolean`}),` — checkbox/toggle (true/false).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`select`}),` — dropdown list (requires `,c.jsx(t.code,{children:`options`}),` to be filled).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`array`}),` — array input.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`object`}),` — editor for JSON objects.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`storybookcategory`,children:c.jsx(t.code,{children:`StorybookCategory`})}),`
`,c.jsx(t.p,{children:`Used for grouping properties into logical blocks:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actions`}),` (`,c.jsx(t.code,{children:`'Actions'`}),`) — actions and events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`adaptive`}),` (`,c.jsx(t.code,{children:`'Adaptive'`}),`) — responsiveness and adaptive alignment parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`aria`}),` (`,c.jsx(t.code,{children:`'ARIA'`}),`) — accessibility (ARIA) attributes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arrow`}),` (`,c.jsx(t.code,{children:`'Arrow'`}),`) — arrow and directional indicator parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`attributes`}),` (`,c.jsx(t.code,{children:`'Attributes'`}),`) — HTML attributes and system properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bars`}),` (`,c.jsx(t.code,{children:`'Bars'`}),`) — bars, panels, and progress indicator parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`counter`}),` (`,c.jsx(t.code,{children:`'Counter'`}),`) — counter and badge parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`form`}),` (`,c.jsx(t.code,{children:`'Form'`}),`) — form and input element properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hook`}),` (`,c.jsx(t.code,{children:`'Hook'`}),`) — hooks and composable function parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon`}),` (`,c.jsx(t.code,{children:`'Icon'`}),`) — icon parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`information`}),` (`,c.jsx(t.code,{children:`'Information'`}),`) — informational properties and tooltips.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask`}),` (`,c.jsx(t.code,{children:`'Mask'`}),`) — input mask parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`option`}),` (`,c.jsx(t.code,{children:`'Options'`}),`) — options and selection lists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search`}),` (`,c.jsx(t.code,{children:`'Search'`}),`) — search and filtering parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sort`}),` (`,c.jsx(t.code,{children:`'Sort'`}),`) — sorting parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status`}),` (`,c.jsx(t.code,{children:`'Status'`}),`) — component states (loading, error, active, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`style`}),` (`,c.jsx(t.code,{children:`'Styles'`}),`) — appearance and styling parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`technical`}),` (`,c.jsx(t.code,{children:`'Technical'`}),`) — technical and internal settings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text`}),` (`,c.jsx(t.code,{children:`'Text'`}),`) — text parameters and typography.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value`}),` (`,c.jsx(t.code,{children:`'Values'`}),`) — primary component values.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};