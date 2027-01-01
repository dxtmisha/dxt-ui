import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToAbstract - Base Transformation Class`}),`
`,c.jsx(n.h1,{id:`propertiestoabstract-class`,children:`PropertiesToAbstract Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToAbstract`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToAbstract`}),` class serves as the foundation for all property (token) transformation processes within the system. It defines a common transformation lifecycle, ranging from data initialization to cache persistence.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lifecycle Standardization`}),` — ensures a consistent execution order (`,c.jsx(n.code,{children:`init`}),` -> `,c.jsx(n.code,{children:`write`}),`) across all subclasses.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`PropertiesItems Integration`}),` — provide centralized management of property items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Management`}),` — automates the process of writing intermediate results to a specified file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`As an abstract class, it cannot be instantiated directly. It is intended to be extended by concrete transformation classes (e.g., for SCSS or JSON generation).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example subclass implementation:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`class MyPropertiesTransformer extends PropertiesToAbstract {
  protected readonly FILE_CACHE = 'my-cache-file.json'

  protected init(): void {
    // Initialization and transformation logic
    console.log('Transforming data...')
  }
}
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`to`,children:c.jsx(n.code,{children:`to`})}),`
`,c.jsx(n.p,{children:`Executes the full transformation cycle. This method is the public entry point and ensures a strict sequence of actions: data initialization followed by data writing.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new MyPropertiesTransformer(items);
transformer.to(); // Starts the process
`})}),`
`,c.jsxs(n.h3,{id:`init-abstract`,children:[c.jsx(n.code,{children:`init`}),` (abstract)`]}),`
`,c.jsx(n.p,{children:`An abstract protected method that must be implemented by subclasses. The primary data processing logic should be centered within this method.`}),`
`,c.jsxs(n.h3,{id:`write-protected`,children:[c.jsx(n.code,{children:`write`}),` (protected)`]}),`
`,c.jsxs(n.p,{children:[`Writes the current state of property items (`,c.jsx(n.code,{children:`PropertiesItems`}),`) to a file defined by the `,c.jsx(n.code,{children:`FILE_CACHE`}),` path.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(n.h3,{id:`file_cache-abstract`,children:[c.jsx(n.code,{children:`FILE_CACHE`}),` (abstract)`]}),`
`,c.jsx(n.p,{children:`An abstract property defining the file path where the transformation results will be saved. It must be overridden in every concrete subclass.`}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`creating-a-custom-transformer`,children:`Creating a Custom Transformer`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`export class PropertiesToCustom extends PropertiesToAbstract {
  protected readonly FILE_CACHE = 'custom-tokens.json'

  protected init(): void {
    // Example of data modification before writing
    forEach(this.items, (item) => {
      item.myData = 'processed'
    })
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};