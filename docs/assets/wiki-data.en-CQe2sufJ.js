import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/4. Wiki Data Configuration`}),`
`,c.jsx(n.h1,{id:`wiki-data-configuration`,children:`Wiki Data Configuration`}),`
`,c.jsxs(n.p,{children:[`To manage demo data and Storybook arguments within a specific project (e.g., `,c.jsx(n.code,{children:`d1`}),`), the `,c.jsx(n.code,{children:`src/wiki/wiki.ts`}),` file is used. This file allows you to supplement or override global Wiki settings defined in the main `,c.jsx(n.code,{children:`@dxtmisha/wiki`}),` package.`]}),`
`,c.jsx(n.h3,{id:`why-is-this-needed`,children:`Why is this needed?`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`wiki.ts`}),` file serves as the central configuration point for:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Overriding global default values for Storybook arguments (e.g., button text or icons).`}),`
`,c.jsx(n.li,{children:`Configuring selection lists (options) for project-specific resources.`}),`
`,c.jsx(n.li,{children:`Adding unique demo data not included in the base library.`}),`
`]}),`
`,c.jsx(n.h3,{id:`how-to-work-with-the-file`,children:`How to work with the file`}),`
`,c.jsxs(n.p,{children:[`In each component package (e.g., `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`), the `,c.jsx(n.code,{children:`src/wiki/wiki.ts`}),` file exports an object of type `,c.jsx(n.code,{children:`StorybookArgsToList`}),`. This object imports the base `,c.jsx(n.code,{children:`wiki`}),` data items and modifies them as needed.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StorybookControl, StorybookCategory, type StorybookArgsToList } from '@dxtmisha/wiki'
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
`,c.jsx(n.h2,{id:`naming-conventions`,children:`Naming Conventions`}),`
`,c.jsxs(n.p,{children:[`The choice of key name in the `,c.jsx(n.code,{children:`wiki`}),` object determines the scope of the settings:`]}),`
`,c.jsx(n.h4,{id:`global-properties`,children:`Global Properties`}),`
`,c.jsxs(n.p,{children:[`If the key consists only of the property name (e.g., `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`size`}),`, `,c.jsx(n.code,{children:`text`}),`), the settings are considered `,c.jsx(n.strong,{children:`global`}),`. They are automatically applied to all components in the system that have that property. This is useful for defining uniform descriptions or control types for the entire library.`]}),`
`,c.jsx(n.h4,{id:`specific-properties`,children:`Specific Properties`}),`
`,c.jsxs(n.p,{children:[`If the key contains a dot, it is interpreted as `,c.jsx(n.code,{children:`[ComponentName].[PropertyName]`}),` (e.g., `,c.jsx(n.code,{children:`button.size`}),`, `,c.jsx(n.code,{children:`input.value`}),`).`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Settings are applied `,c.jsx(n.strong,{children:`only to the specified component`}),`.`]}),`
`,c.jsx(n.li,{children:`These values take precedence over global settings.`}),`
`,c.jsx(n.li,{children:`Allows defining unique behavior or default values for a specific element without affecting others.`}),`
`]}),`
`,c.jsx(n.h2,{id:`data-type-structure`,children:`Data Type Structure`}),`
`,c.jsxs(n.p,{children:[`To correctly configure the `,c.jsx(n.code,{children:`wiki.ts`}),` file, it is important to understand the structure of the types used. Below is a detailed description of the main `,c.jsx(n.code,{children:`StorybookArgsToList`}),` type and its components.`]}),`
`,c.jsx(n.h3,{id:`storybookargstolist`,children:c.jsx(n.code,{children:`StorybookArgsToList`})}),`
`,c.jsxs(n.p,{children:[`This is a record type (`,c.jsx(n.code,{children:`Record`}),`) used for argument configuration.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Key`}),`: Argument name (string).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Value`}),`: An object of type `,c.jsx(n.code,{children:`StorybookArgsToItem`}),`.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`storybookargstoitem`,children:c.jsx(n.code,{children:`StorybookArgsToItem`})}),`
`,c.jsx(n.p,{children:`Describes the configuration of a specific Storybook control.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: StorybookControl`}),` — defines the interface type for controlling the value (text field, toggle, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: StorybookArgsToOptionsByType`}),` — an object for advanced behavior and display settings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDemo?: boolean`}),` — indicates that the parameter is for demonstration purposes only.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`demo?: any`}),` — demonstration data that will be substituted into examples.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`demoOptions?: Record<string, any>`}),` — additional demo options for the item.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hide?: boolean`}),` — allows hiding the parameter from the argument table if it is purely technical.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`storybookargstooptionsbytype`,children:c.jsx(n.code,{children:`StorybookArgsToOptionsByType`})}),`
`,c.jsx(n.p,{children:`An object for configuring argument metadata and constraints.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category?: StorybookCategory`}),` — category name for grouping in the table (use values from the `,c.jsx(n.code,{children:`StorybookCategory`}),` enum).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: StorybookControl | string | string[]`}),` — data type or target control type (e.g., `,c.jsx(n.code,{children:`'string'`}),`, `,c.jsx(n.code,{children:`['string', 'File']`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: string | number | boolean`}),` — default value displayed in documentation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: any`}),` — current value of the argument.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: StorybookArgsToDescription`}),` (`,c.jsx(n.code,{children:`string | Record<string, string>`}),`) — property description. Can be a string or an object with language translations (`,c.jsx(n.code,{children:`en`}),`, `,c.jsx(n.code,{children:`ru`}),`, `,c.jsx(n.code,{children:`vi`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: (string | number)[] | Record<string, string>`}),` — list of available options for selection (relevant for `,c.jsx(n.code,{children:`select`}),` control type).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min?: number`}),` / `,c.jsx(n.code,{children:`max?: number`}),` — minimum and maximum values for numeric controls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`order?: number`}),` — numeric index for sorting arguments in the list.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`enums`,children:`Enums`}),`
`,c.jsx(n.h4,{id:`storybookcontrol`,children:c.jsx(n.code,{children:`StorybookControl`})}),`
`,c.jsx(n.p,{children:`Defines the visual type of the control:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text`}),` — text field.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string`}),` — string input field.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`number`}),` — numeric input.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`boolean`}),` — checkbox/toggle (true/false).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`select`}),` — dropdown list (requires `,c.jsx(n.code,{children:`options`}),` to be filled).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`array`}),` — array input.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`object`}),` — editor for JSON objects.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`storybookcategory`,children:c.jsx(n.code,{children:`StorybookCategory`})}),`
`,c.jsx(n.p,{children:`Used for grouping properties into logical blocks:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actions`}),` (`,c.jsx(n.code,{children:`'Actions'`}),`) — actions and events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`adaptive`}),` (`,c.jsx(n.code,{children:`'Adaptive'`}),`) — responsiveness and adaptive alignment parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`aria`}),` (`,c.jsx(n.code,{children:`'ARIA'`}),`) — accessibility (ARIA) attributes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arrow`}),` (`,c.jsx(n.code,{children:`'Arrow'`}),`) — arrow and directional indicator parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attributes`}),` (`,c.jsx(n.code,{children:`'Attributes'`}),`) — HTML attributes and system properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bars`}),` (`,c.jsx(n.code,{children:`'Bars'`}),`) — bars, panels, and progress indicator parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`counter`}),` (`,c.jsx(n.code,{children:`'Counter'`}),`) — counter and badge parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`form`}),` (`,c.jsx(n.code,{children:`'Form'`}),`) — form and input element properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hook`}),` (`,c.jsx(n.code,{children:`'Hook'`}),`) — hooks and composable function parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon`}),` (`,c.jsx(n.code,{children:`'Icon'`}),`) — icon parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`information`}),` (`,c.jsx(n.code,{children:`'Information'`}),`) — informational properties and tooltips.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask`}),` (`,c.jsx(n.code,{children:`'Mask'`}),`) — input mask parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`option`}),` (`,c.jsx(n.code,{children:`'Options'`}),`) — options and selection lists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search`}),` (`,c.jsx(n.code,{children:`'Search'`}),`) — search and filtering parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sort`}),` (`,c.jsx(n.code,{children:`'Sort'`}),`) — sorting parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status`}),` (`,c.jsx(n.code,{children:`'Status'`}),`) — component states (loading, error, active, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style`}),` (`,c.jsx(n.code,{children:`'Styles'`}),`) — appearance and styling parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`technical`}),` (`,c.jsx(n.code,{children:`'Technical'`}),`) — technical and internal settings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text`}),` (`,c.jsx(n.code,{children:`'Text'`}),`) — text parameters and typography.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value`}),` (`,c.jsx(n.code,{children:`'Values'`}),`) — primary component values.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};