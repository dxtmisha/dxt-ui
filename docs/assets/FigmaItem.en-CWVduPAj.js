import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-code/Classes/FigmaItem - Figma node wrapper`}),`
`,c.jsxs(n.h1,{id:`class-figmaitem`,children:[`Class `,c.jsx(n.code,{children:`FigmaItem`})]}),`
`,c.jsx(n.p,{children:`A versatile wrapper class for interacting with any type of Figma node. It provides typed methods for type checking, tree navigation, and common operations such as exporting and viewport management.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type Safety`}),` — Utilizes Type Guards (`,c.jsx(n.code,{children:`isFrame`}),`, `,c.jsx(n.code,{children:`isText`}),`, etc.) for safe access to properties specific to certain node types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Navigation`}),` — Convenient methods for retrieving parent elements or child nodes already wrapped in `,c.jsx(n.code,{children:`FigmaItem`}),` instances.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Integrated Actions`}),` — Built-in support for exporting nodes to JPG/JSON and controlling the Figma viewport (selection and zoom).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Wrap any Figma node in a `,c.jsx(n.code,{children:`FigmaItem`}),` instance to access its helper methods.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaItem } from '@dxtmisha/figma-code'

// Wrap a node (e.g., from selection)
const item = new FigmaItem(figma.currentPage.selection[0])

if (item.isFrame()) {
  console.log('Node is a frame:', item.getName())
}
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`type-guards`,children:`Type Guards`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDocument(): boolean`}),` — Checks if the node is a Document.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFrame(): boolean`}),` — Checks if the node is a Frame.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSection(): boolean`}),` — Checks if the node is a Section.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isText(): boolean`}),` — Checks if the node is a Text node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTextNoValue(): boolean`}),` — Checks if the node is a text node with meaningful content.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inCurrentPage(): boolean`}),` — Checks if the node belongs to the current active page.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hierarchy-and-navigation`,children:`Hierarchy and Navigation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): T`}),` — Returns the original Figma node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParent(): UiFigmaNode | undefined`}),` — Returns the original parent node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParentItem(): FigmaItem | undefined`}),` — Returns the parent node wrapped in `,c.jsx(n.code,{children:`FigmaItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParentPage(): PageNode | undefined`}),` — Returns the parent page of the node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParentPageItem(): FigmaItem | undefined`}),` — Returns the parent page wrapped in `,c.jsx(n.code,{children:`FigmaItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getChildren(): UiFigmaNode[]`}),` — Returns the list of child nodes in original format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getChildrenItems(): FigmaItem[]`}),` — Returns all child nodes wrapped in `,c.jsx(n.code,{children:`FigmaItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`content-and-information`,children:`Content and Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getId(): string`}),` — Returns the unique identifier of the node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(): string`}),` — Returns the name of the node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getType(): string`}),` — Returns the node type string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getText(): string`}),` — Returns the text content (for text nodes only).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfo(): Promise<UiFigmaFramesItem>`}),` — Asynchronously collects basic node information (name, ID, screenshot).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCss(): Promise<Record<string, string>>`}),` — Asynchronously extracts CSS styles of the node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStyles(): Promise<UiFigmaFrameStylesItem>`}),` — Asynchronously extracts extended style information (CSS, text, JSON).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`export-and-actions`,children:`Export and Actions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exportJpg(): Promise<Uint8Array>`}),` — Exports the node as a JPG image.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exportSvg(svgIdAttribute: boolean = true): Promise<string | Uint8Array>`}),` — Exports the node as SVG.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exportJson(): Promise<any>`}),` — Exports full node data in JSON format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exportJsonCompact(): Promise<UiFigmaFrameStylesData | undefined>`}),` — Exports node data in a compact JSON format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toSelection(): void`}),` — Selects the node and focuses the viewport on it.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toPageAndSelection(): Promise<void>`}),` — Switches to the node's page and selects it.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(n.h4,{id:`uifigmaframesitem`,children:c.jsx(n.code,{children:`UiFigmaFramesItem`})}),`
`,c.jsx(n.p,{children:`Simplified information about an element for display in the interface.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — The name of the element in Figma.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string`}),` — The unique identifier of the node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: Uint8Array | string`}),` — A screenshot of the element (binary data or base64).`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmaframestylesitem`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesItem`})}),`
`,c.jsxs(n.p,{children:[`Extended information about an element, including its styles. Inherits all fields from `,c.jsx(n.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`json?: UiFigmaFrameStylesData`}),` — Node data and styles structure in JSON format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — Text content (if the node is a text node).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles?: Record<string, string>`}),` — An object with CSS properties of the element itself.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`childrenStyles?: Record<string, Record<string, string>>`}),` — A map of CSS styles for all child elements, indexed by their ID.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmaframestylesdata`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesData`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`document: UiFigmaFrameStylesJson`}),` — Node tree in a compact format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles: Record<string, any>`}),` — A dictionary of document style definitions.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmaframestylesjson`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesJson`})}),`
`,c.jsx(n.p,{children:`Compact representation of a Figma node for JSON export.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string`}),` — Unique identifier of the node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Name of the node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Type of the node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`characters?: string`}),` — Text (for text nodes).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: UiFigmaFrameStylesJson[]`}),` — Recursive list of child elements.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style?: Record<string, any>`}),` — Appearance parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles?: Record<string, any>`}),` — Associated styles.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};