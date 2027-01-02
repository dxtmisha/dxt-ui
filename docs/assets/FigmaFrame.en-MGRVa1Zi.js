import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-code/Classes/FigmaFrame - Analyzing Figma structure`}),`
`,c.jsxs(t.h1,{id:`class-figmaframe`,children:[`Class `,c.jsx(t.code,{children:`FigmaFrame`})]}),`
`,c.jsx(t.p,{children:`A utility class for analyzing and interacting with the structure of Figma pages or selections. It recursively scans node trees, filters elements by type, and provides helper methods for text extraction and screenshot generation.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Scanning`}),` — Automatically indexes all nested elements within the provided context (page or selection).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Selection Support`}),` — Can be initialized to target either the entire document page or only the user's current selection.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Text Aggregation`}),` — The `,c.jsx(t.code,{children:`getTexts()`}),` method groups identical text strings together, providing a list of unique values and their associated node IDs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Export`}),` — Simplifies the process of generating screenshots for main elements within the frame.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`Create a new instance by providing a starting node (usually a page) and specifying if it should focus on the selection.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaFrame } from '@dxtmisha/figma-code'

// Analyze the entire current page
const frameAnalyzer = new FigmaFrame(figma.currentPage)

// Analyze only the selected items
const selectionAnalyzer = new FigmaFrame(figma.currentPage, true)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`state-and-navigation`,children:`State and Navigation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSelection(): boolean`}),` — Checks if the analyzer was initialized to work with the user's current selection.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMainFrames(): FigmaItem[]`}),` — Extracts the main frames or sections from the root of the current context.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`filtering-and-selection`,children:`Filtering and Selection`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItemsFrame(): FigmaItem<FrameNode>[]`}),` — Returns a list of all nested nodes that are frames.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItemsSection(): FigmaItem<SectionNode>[]`}),` — Returns a list of all nested nodes that are sections.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItemsText(): FigmaItem<TextNode>[]`}),` — Returns a list of all nested text nodes.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`content-and-information`,children:`Content and Information`}),`
`,c.jsx(t.h4,{id:`getitemsinfo`,children:c.jsx(t.code,{children:`getItemsInfo`})}),`
`,c.jsx(t.p,{children:`Asynchronously collects detailed information (name, ID, screenshot) for all items in the frame.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<UiFigmaFramesList>`}),` — A promise with a list of item information.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const infoList: UiFigmaFramesList = await frame.getItemsInfo()
/*
[
  { id: '1:10', name: 'Button', image: Uint8Array[...] },
  { id: '1:25', name: 'Card', image: 'data:image/png;base64...' }
]
*/
`})}),`
`,c.jsx(t.h4,{id:`getmainitemsinfo`,children:c.jsx(t.code,{children:`getMainItemsInfo`})}),`
`,c.jsx(t.p,{children:`Asynchronously collects detailed information only for the main (top-level) elements.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<UiFigmaFramesList>`}),` — A promise with a list of main item information.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const mainInfoList: UiFigmaFramesList = await frame.getMainItemsInfo()
/*
[
  { id: '1:10', name: 'Login Screen', image: Uint8Array[...] }
]
*/
`})}),`
`,c.jsx(t.h4,{id:`gettexts`,children:c.jsx(t.code,{children:`getTexts`})}),`
`,c.jsx(t.p,{children:`Groups text nodes by their content, returning unique strings and a list of corresponding node IDs.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`UiFigmaItemText[]`}),` — An array of grouped text items.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const groupedTexts: UiFigmaItemText[] = frame.getTexts()
/*
[
  { id: ['1:10', '1:15'], text: 'Submit' },
  { id: ['1:20'], text: 'Cancel' }
]
*/
`})}),`
`,c.jsx(t.h3,{id:`styles-analysis`,children:`Styles Analysis`}),`
`,c.jsx(t.h4,{id:`getitemscss`,children:c.jsx(t.code,{children:`getItemsCss`})}),`
`,c.jsx(t.p,{children:`Generates a map of CSS styles for all items in the frame.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<UiFigmaFrameStylesCssList>`}),` — A promise with a style map indexed by node ID.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const cssStyles: UiFigmaFrameStylesCssList = await frame.getItemsCss()
/*
{
  '1:10': { 'color': '#ff0000', 'font-size': '14px' },
  '1:12': { 'background': '#ffffff', 'padding': '10px' }
}
*/
`})}),`
`,c.jsx(t.h4,{id:`getitemsstyles`,children:c.jsx(t.code,{children:`getItemsStyles`})}),`
`,c.jsx(t.p,{children:`Extracts full style data (document JSON structure, text, CSS) for all items.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<UiFigmaFrameStylesList>`}),` — A promise with a list of extended style data.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const stylesList: UiFigmaFrameStylesList = await frame.getItemsStyles()
/*
[
  { 
    id: '1:10', 
    name: 'Label', 
    text: 'Username', 
    styles: { 'color': '#333' },
    json: { document: {...}, styles: {...} }
  }
]
*/
`})}),`
`,c.jsx(t.h4,{id:`getmainitemsstyles`,children:c.jsx(t.code,{children:`getMainItemsStyles`})}),`
`,c.jsx(t.p,{children:`Extracts full style data only for the main elements, including styles of their children.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<UiFigmaFrameStylesList>`}),` — A promise with a list of extended style data for main elements.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const mainStylesList: UiFigmaFrameStylesList = await frame.getMainItemsStyles()
/*
[
  { 
    id: '1:10', 
    name: 'Login Form', 
    childrenStyles: {
       '1:11': { 'color': '#000' },
       '1:12': { 'margin-top': '20px' }
    }
  }
]
*/
`})}),`
`,c.jsx(t.h3,{id:`actions-and-export`,children:`Actions and Export`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`screenshot(): Promise<Uint8Array[]>`}),` — Creates screenshots in JPG format for all main elements.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(t.h4,{id:`uifigmanode`,children:c.jsx(t.code,{children:`UiFigmaNode`})}),`
`,c.jsxs(t.p,{children:[`The base type for Figma nodes. It represents a union of nodes (`,c.jsx(t.code,{children:`SceneNode | DocumentNode | PageNode | FrameNode`}),`, etc.) that support nesting and standard Figma API properties.`]}),`
`,c.jsx(t.h4,{id:`uifigmaitemtext`,children:c.jsx(t.code,{children:`UiFigmaItemText`})}),`
`,c.jsx(t.p,{children:`The result of grouping text layers by their content.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string[]`}),` — An array of unique node identifiers that have the same text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text: string`}),` — The actual text string.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmamessagetexts`,children:c.jsx(t.code,{children:`UiFigmaMessageTexts`})}),`
`,c.jsx(t.p,{children:`A data structure for transmitting text analysis results.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`frame: FigmaFrame`}),` — An instance of the analyzer class.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`texts: UiFigmaItemText[]`}),` — A list of found and grouped text items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`screenshot: Uint8Array[]`}),` — An array of screenshots for the main elements.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmaframesitem`,children:c.jsx(t.code,{children:`UiFigmaFramesItem`})}),`
`,c.jsx(t.p,{children:`Simplified information about an element for display in the interface.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — The name of the element in Figma.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string`}),` — The unique identifier of the node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: Uint8Array | string`}),` — A screenshot of the element (binary data or base64).`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmaframestylesitem`,children:c.jsx(t.code,{children:`UiFigmaFrameStylesItem`})}),`
`,c.jsxs(t.p,{children:[`Extended information about an element, including its styles. Inherits all fields from `,c.jsx(t.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`json?: UiFigmaFrameStylesData`}),` — Node data and styles structure in JSON format.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string`}),` — Text content (if the node is a text node).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles?: Record<string, string>`}),` — An object with CSS properties of the element itself.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`childrenStyles?: Record<string, Record<string, string>>`}),` — A map of CSS styles for all child elements, indexed by their ID.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmaframestylesdata`,children:c.jsx(t.code,{children:`UiFigmaFrameStylesData`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`document: UiFigmaFrameStylesJson`}),` — Node tree in a compact format.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles: Record<string, any>`}),` — A dictionary of document style definitions.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmaframestyleslist`,children:c.jsx(t.code,{children:`UiFigmaFrameStylesList`})}),`
`,c.jsxs(t.p,{children:[`An array of `,c.jsx(t.code,{children:`UiFigmaFrameStylesItem`}),` objects.`]}),`
`,c.jsx(t.h4,{id:`uifigmaframestylescsslist`,children:c.jsx(t.code,{children:`UiFigmaFrameStylesCssList`})}),`
`,c.jsxs(t.p,{children:[`An object (`,c.jsx(t.code,{children:`Record<string, Record<string, string>>`}),`) where the key is the node ID and the value is its set of CSS styles.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};