import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/figma-code/Classes/FigmaFrame - Analyzing Figma structure`}),`
`,c.jsxs(n.h1,{id:`class-figmaframe`,children:[`Class `,c.jsx(n.code,{children:`FigmaFrame`})]}),`
`,c.jsx(n.p,{children:`A utility class for analyzing and interacting with the structure of Figma pages or selections. It recursively scans node trees, filters elements by type, and provides helper methods for text extraction and screenshot generation.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Scanning`}),` — Automatically indexes all nested elements within the provided context (page or selection).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Selection Support`}),` — Can be initialized to target either the entire document page or only the user's current selection.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Text Aggregation`}),` — The `,c.jsx(n.code,{children:`getTexts()`}),` method groups identical text strings together, providing a list of unique values and their associated node IDs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Export`}),` — Simplifies the process of generating screenshots for main elements within the frame.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`Create a new instance by providing a starting node (usually a page) and specifying if it should focus on the selection.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaFrame } from '@dxtmisha/figma-code'

// Analyze the entire current page
const frameAnalyzer = new FigmaFrame(figma.currentPage)

// Analyze only the selected items
const selectionAnalyzer = new FigmaFrame(figma.currentPage, true)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`state-and-navigation`,children:`State and Navigation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelection(): boolean`}),` — Checks if the analyzer was initialized to work with the user's current selection.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMainFrames(): FigmaItem[]`}),` — Extracts the main frames or sections from the root of the current context.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`filtering-and-selection`,children:`Filtering and Selection`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItemsFrame(): FigmaItem<FrameNode>[]`}),` — Returns a list of all nested nodes that are frames.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItemsSection(): FigmaItem<SectionNode>[]`}),` — Returns a list of all nested nodes that are sections.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItemsText(): FigmaItem<TextNode>[]`}),` — Returns a list of all nested text nodes.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`content-and-information`,children:`Content and Information`}),`
`,c.jsx(n.h4,{id:`getitemsinfo`,children:c.jsx(n.code,{children:`getItemsInfo`})}),`
`,c.jsx(n.p,{children:`Asynchronously collects detailed information (name, ID, screenshot) for all items in the frame.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFramesList>`}),` — A promise with a list of item information.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const infoList: UiFigmaFramesList = await frame.getItemsInfo()
/*
[
  { id: '1:10', name: 'Button', image: Uint8Array[...] },
  { id: '1:25', name: 'Card', image: 'data:image/png;base64...' }
]
*/
`})}),`
`,c.jsx(n.h4,{id:`getmainitemsinfo`,children:c.jsx(n.code,{children:`getMainItemsInfo`})}),`
`,c.jsx(n.p,{children:`Asynchronously collects detailed information only for the main (top-level) elements.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFramesList>`}),` — A promise with a list of main item information.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const mainInfoList: UiFigmaFramesList = await frame.getMainItemsInfo()
/*
[
  { id: '1:10', name: 'Login Screen', image: Uint8Array[...] }
]
*/
`})}),`
`,c.jsx(n.h4,{id:`gettexts`,children:c.jsx(n.code,{children:`getTexts`})}),`
`,c.jsx(n.p,{children:`Groups text nodes by their content, returning unique strings and a list of corresponding node IDs.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`UiFigmaItemText[]`}),` — An array of grouped text items.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const groupedTexts: UiFigmaItemText[] = frame.getTexts()
/*
[
  { id: ['1:10', '1:15'], text: 'Submit' },
  { id: ['1:20'], text: 'Cancel' }
]
*/
`})}),`
`,c.jsx(n.h3,{id:`styles-analysis`,children:`Styles Analysis`}),`
`,c.jsx(n.h4,{id:`getitemscss`,children:c.jsx(n.code,{children:`getItemsCss`})}),`
`,c.jsx(n.p,{children:`Generates a map of CSS styles for all items in the frame.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFrameStylesCssList>`}),` — A promise with a style map indexed by node ID.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const cssStyles: UiFigmaFrameStylesCssList = await frame.getItemsCss()
/*
{
  '1:10': { 'color': '#ff0000', 'font-size': '14px' },
  '1:12': { 'background': '#ffffff', 'padding': '10px' }
}
*/
`})}),`
`,c.jsx(n.h4,{id:`getitemsstyles`,children:c.jsx(n.code,{children:`getItemsStyles`})}),`
`,c.jsx(n.p,{children:`Extracts full style data (document JSON structure, text, CSS) for all items.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFrameStylesList>`}),` — A promise with a list of extended style data.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const stylesList: UiFigmaFrameStylesList = await frame.getItemsStyles()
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
`,c.jsx(n.h4,{id:`getmainitemsstyles`,children:c.jsx(n.code,{children:`getMainItemsStyles`})}),`
`,c.jsx(n.p,{children:`Extracts full style data only for the main elements, including styles of their children.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFrameStylesList>`}),` — A promise with a list of extended style data for main elements.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const mainStylesList: UiFigmaFrameStylesList = await frame.getMainItemsStyles()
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
`,c.jsx(n.h3,{id:`actions-and-export`,children:`Actions and Export`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`screenshot(): Promise<Uint8Array[]>`}),` — Creates screenshots in JPG format for all main elements.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(n.h4,{id:`uifigmanode`,children:c.jsx(n.code,{children:`UiFigmaNode`})}),`
`,c.jsxs(n.p,{children:[`The base type for Figma nodes. It represents a union of nodes (`,c.jsx(n.code,{children:`SceneNode | DocumentNode | PageNode | FrameNode`}),`, etc.) that support nesting and standard Figma API properties.`]}),`
`,c.jsx(n.h4,{id:`uifigmaitemtext`,children:c.jsx(n.code,{children:`UiFigmaItemText`})}),`
`,c.jsx(n.p,{children:`The result of grouping text layers by their content.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string[]`}),` — An array of unique node identifiers that have the same text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — The actual text string.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmamessagetexts`,children:c.jsx(n.code,{children:`UiFigmaMessageTexts`})}),`
`,c.jsx(n.p,{children:`A data structure for transmitting text analysis results.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`frame: FigmaFrame`}),` — An instance of the analyzer class.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`texts: UiFigmaItemText[]`}),` — A list of found and grouped text items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`screenshot: Uint8Array[]`}),` — An array of screenshots for the main elements.`]}),`
`]}),`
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
`,c.jsx(n.h4,{id:`uifigmaframestyleslist`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesList`})}),`
`,c.jsxs(n.p,{children:[`An array of `,c.jsx(n.code,{children:`UiFigmaFrameStylesItem`}),` objects.`]}),`
`,c.jsx(n.h4,{id:`uifigmaframestylescsslist`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesCssList`})}),`
`,c.jsxs(n.p,{children:[`An object (`,c.jsx(n.code,{children:`Record<string, Record<string, string>>`}),`) where the key is the node ID and the value is its set of CSS styles.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};