import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/3. Creating and Managing Components`}),`
`,c.jsx(n.h1,{id:`creating-and-managing-components`,children:`Creating and Managing Components`}),`
`,c.jsxs(n.p,{children:[`The development process in the `,c.jsx(n.strong,{children:`DXT UI`}),` system is as automated as possible using code generation scripts. The core idea is that the developer describes the component metadata, and the system automatically creates and updates the necessary files (props, styles, templates).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
npm run ui [ComponentName]
`})}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`npm run ui`}),` command is the main tool for working with components. It automatically scans directories, finds new or modified folders, and synchronizes all related files (`,c.jsx(n.code,{children:`props.ts`}),`, `,c.jsx(n.code,{children:`styleToken.scss`}),`, `,c.jsx(n.code,{children:`.vue`}),`) based on the data in `,c.jsx(n.code,{children:`properties.json`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`To create or update a specific component, simply run the command after making changes to its folder.`}),`
`,c.jsx(n.li,{children:`To fully rebuild the library and update all exports, run the command without parameters.`}),`
`]}),`
`,c.jsx(n.h2,{id:`creating-a-new-component`,children:`Creating a New Component`}),`
`,c.jsx(n.p,{children:`To create a new component from scratch, follow these steps:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Create Directory`}),`: In the `,c.jsx(n.code,{children:`src/components/Ui/`}),` folder (or in your project), create a new folder with the name of the component (e.g., `,c.jsx(n.code,{children:`MyButton`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Run Initialization`}),`: Execute the `,c.jsx(n.code,{children:`ui`}),` command (or `,c.jsx(n.code,{children:`npm run ui`}),`). The script will automatically detect the new folder and create the necessary files inside it.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})}),`
`,c.jsxs(n.p,{children:[`The system will create a `,c.jsx(n.code,{children:`properties.json`}),` file with a basic structure, along with all supporting files (props, styles, vue).`]}),`
`,c.jsxs(n.ol,{start:`3`,children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fill Properties`}),`: Edit the created `,c.jsx(n.code,{children:`properties.json`}),` file by adding modifiers and tokens.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Synchronize Changes`}),`: Run the `,c.jsx(n.code,{children:`ui`}),` command again to update all associated files based on your changes.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})}),`
`,c.jsx(n.h3,{id:`generation-result`,children:`Generation Result`}),`
`,c.jsx(n.p,{children:`The system will automatically create the following files based on your metadata and the selected constructor:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props.ts`}),` — typed properties extending the constructor and defining default values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleToken.scss`}),` — SCSS tokens and mixins.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignComponent.vue`}),` — main Vue component with initialization logic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index.ts`}),`, `,c.jsx(n.code,{children:`wiki.ts`}),`, `,c.jsx(n.code,{children:`stories.ts`}),` — export, documentation, and stories files.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuring-dependencies-in-vue`,children:`Configuring Dependencies in Vue`}),`
`,c.jsxs(n.p,{children:[`In the generated `,c.jsx(n.code,{children:`.vue`}),` file, when initializing the `,c.jsx(n.code,{children:`Design`}),` class (e.g., `,c.jsx(n.code,{children:`BarsDesign`}),`), you can pass a `,c.jsx(n.code,{children:`components`}),` object. This allows you to connect child components required for the current one to function (e.g., icons or progress indicators).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Only connect the components that are actually used. If a dependent component (e.g., `,c.jsx(n.code,{children:`ripple`}),`) is not needed in your implementation, it can simply be omitted from the object.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`To manage the properties of child components, use the `,c.jsx(n.code,{children:`compMod`}),` parameter. This allows you to pass default values for the props of internal elements (e.g., setting the size or style of a button within a navigation bar).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const design = new BarsDesign('my.bars', props, {
  emits,
  classes: classesToken,
  components: {
    button: MyButton
  },
  compMod: {
    button: {
      text: true,
      size: 'xs',
      inverse: true
    }
  }
})
`})}),`
`,c.jsx(n.h3,{id:`working-with-props-and-defaults`,children:`Working with Props and Defaults`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`props.ts`}),` file contains a `,c.jsx(n.code,{children:`defaults`}),` object that combines standard values from the constructor with settings specific to your component.`]}),`
`,c.jsxs(n.p,{children:[`Example in the `,c.jsx(n.code,{children:`props.ts`}),` file:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`export const defaults: object = {
  ...defaultsBars,
  iconBack: 'arrow_back',
  paddingByIndent: true
}
`})}),`
`,c.jsx(n.h2,{id:`updating-a-component`,children:`Updating a Component`}),`
`,c.jsxs(n.p,{children:[`If you need to change component properties (add a modifier, change a token, or a CSS value), follow the `,c.jsx(n.strong,{children:`"Source of Truth"`}),` rule:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Edit the `,c.jsx(n.code,{children:`properties.json`}),` file.`]}),`
`,c.jsxs(n.li,{children:[`Run the command again:`,`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui MyButton
`})}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The script will automatically update `,c.jsx(n.code,{children:`props.ts`}),` (adding new types), `,c.jsx(n.code,{children:`styleToken.scss`}),` (updating variables), and templates while maintaining architectural integrity.`]}),`
`,c.jsx(n.h2,{id:`rebuilding-the-entire-library`,children:`Rebuilding the Entire Library`}),`
`,c.jsxs(n.p,{children:[`When working on several components at once or if you want to update global library exports (media, plugins, types), use the `,c.jsx(n.code,{children:`ui`}),` command without arguments:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};