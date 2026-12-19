import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/media/Classes/MediaFileIcon - Custom File Icon Registry`}),`
`,c.jsx(n.h1,{id:`mediafileicon-class`,children:`MediaFileIcon Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`MediaFileIcon`}),` class is a `,c.jsx(n.strong,{children:`Primary Class (Static)`}),` designed for managing the registration, storage, normalization, and application of custom SVG icons for file extensions and type codes. It serves as the centralized icon registry utilized by `,c.jsx(n.code,{children:`MediaFiles`}),` and `,c.jsx(n.code,{children:`MediaFile`}),` to override default vector icons across the design system.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static Registry`}),` — maintains a prototype-isolated in-memory dictionary (`,c.jsx(n.code,{children:`Object.create(null)`}),`) of custom SVG markup mapped to normalized file codes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Method Chaining`}),` — `,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`addList`}),`, and `,c.jsx(n.code,{children:`reset`}),` return `,c.jsx(n.code,{children:`typeof MediaFileIcon`}),`, allowing expressive call chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Comprehensive Code Normalization`}),` — automatically strips boundary dots and whitespace, removes MIME parameters (after `,c.jsx(n.code,{children:`;`}),`), and converts codes to lowercase (`,c.jsx(n.code,{children:`toCode`}),`) for reliable case-insensitive lookups.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single & Batch Registration`}),` — provides convenient methods for registering individual icons with automatic whitespace trimming (`,c.jsx(n.code,{children:`add`}),`) or importing dictionaries in bulk (`,c.jsx(n.code,{children:`addList`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Defensive Item Enrichment`}),` — safely clones `,c.jsx(n.code,{children:`MediaFileItem`}),` metadata objects and their `,c.jsx(n.code,{children:`extensions`}),` array, overriding the `,c.jsx(n.code,{children:`icon`}),` property via `,c.jsx(n.code,{children:`toItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fast Bailout Optimization`}),` — internal `,c.jsx(n.code,{children:`hasCustomIcons`}),` presence flag guarantees O(1) fast return with zero performance overhead when the registry is empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Runtime Dependencies`}),` — pure string and dictionary operations, fully isomorphic and safe for SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The class is static and does not require instantiation. All methods are invoked directly on `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`registry--management`,children:`Registry & Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get icons(): Readonly<MediaFileIcons>`}),` — returns a prototype-less snapshot dictionary of all registered custom icons for read-only access.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static has(code: string): boolean`}),` — checks whether a custom icon is registered for the specified file code or extension.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: string): string | undefined`}),` — returns the custom SVG icon string for the specified code or extension, or `,c.jsx(n.code,{children:`undefined`}),` if not registered.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static add(code: string, icon: string): typeof MediaFileIcon`}),` — registers a custom SVG icon string (with automatic whitespace trimming) for a specific file code or extension. Returns the class constructor for method chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addList(icons: MediaFileIcons): typeof MediaFileIcon`}),` — registers multiple custom SVG icons in batch from a dictionary. Returns the class constructor for method chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static remove(code: string): boolean`}),` — removes a custom icon by file code or extension, returning `,c.jsx(n.code,{children:`true`}),` if it existed and was removed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): typeof MediaFileIcon`}),` — resets and clears all registered custom icons from the registry. Returns the class constructor for method chaining.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`normalization--item-transform`,children:`Normalization & Item Transform`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static toCode(code: string): string`}),` — normalizes a file code or extension by stripping boundary dots and whitespace, removing MIME parameters after `,c.jsx(n.code,{children:`;`}),`, and converting to lowercase.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static toItem<T extends MediaFileItem | undefined = undefined>(item?: T): MediaFileItemReturn<T>`}),` — defensively clones the file item and its extensions array, applying the custom icon by cascading priority (`,c.jsx(n.code,{children:`code`}),` -> `,c.jsx(n.code,{children:`extensions`}),` -> `,c.jsx(n.code,{children:`mime`}),` -> `,c.jsx(n.code,{children:`category`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`mediafileicons`,children:`MediaFileIcons`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Record<string, string>`}),` — dictionary mapping normalized file codes or extensions to SVG icon markup strings.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — file type code or extension.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — human-readable display name of the file format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — resolved or custom SVG icon markup.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extensions?: string[]`}),` — list of supported file extensions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — associated MIME type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category?: MediaFileCategoryValue`}),` — high-level file category.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: MediaFileGroupValue`}),` — classification group (`,c.jsx(n.code,{children:`neutral`}),`, `,c.jsx(n.code,{children:`category`}),`, `,c.jsx(n.code,{children:`standard`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mediafileitemreturnt`,children:c.jsx(n.code,{children:`MediaFileItemReturn<T>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T extends MediaFileItem ? MediaFileItem : undefined`}),` — conditional return type reflecting whether the input item was provided.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFileIcon } from '@dxtmisha/media'

// Register icons with fluent method chaining
MediaFileIcon
  .reset()
  .add('sketch', '<svg class="icon-sketch">...</svg>')
  .addList({
    psd: '<svg class="icon-psd">...</svg>',
    ai: '<svg class="icon-ai">...</svg>'
  })

// Check if an icon exists and retrieve it
if (MediaFileIcon.has('sketch')) {
  const iconMarkup = MediaFileIcon.get('sketch')
  console.log(iconMarkup)
}

// Retrieve snapshot of all registered icons
const allIcons = MediaFileIcon.icons
console.log(allIcons.sketch)

// Normalize code strings (strips boundary dots, whitespace, and MIME parameters)
console.log(MediaFileIcon.toCode('  ..DOCX..  ')) // 'docx'
console.log(MediaFileIcon.toCode('text/plain; charset=utf-8')) // 'text/plain'

// Remove a specific icon
MediaFileIcon.remove('sketch')

// Reset all registered custom icons
MediaFileIcon.reset()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};