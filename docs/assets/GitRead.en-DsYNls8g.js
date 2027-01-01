import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/GitRead - Git Repository Reader`}),`
`,c.jsx(t.h1,{id:`gitread-class`,children:`GitRead Class`}),`
`,c.jsx(t.p,{children:`A powerful utility class for interacting with a Git repository. It provides high-level methods to retrieve file lists, commit dates, status information in porcelain format, and more.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`File Discovery`}),` — retrieves all tracked files in the current repository or filtered by specific directories.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Status Reporting`}),` — parses `,c.jsx(t.code,{children:`git status --porcelain`}),` to identify modified, added, or untracked files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Commit History`}),` — extracts the last modification date for individual files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Management`}),` — handles relative paths and directory prefixes within the repository structure.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`core-methods`,children:`Core Methods`}),`
`,c.jsx(t.h3,{id:`getlist`,children:c.jsx(t.code,{children:`getList`})}),`
`,c.jsx(t.p,{children:`Retrieves a simplified list of all tracked files in the current repository HEAD, including basic metadata like modified dates.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filter?: (file: string) => boolean`}),` — A callback function to include only files that match specific criteria.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`GitFileList`}),` — An array of `,c.jsx(t.code,{children:`GitFileItem`}),` objects representing the tracked files.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const files = GitRead.getList((f) => f.endsWith('.ts'))
/**
 * [
 *   {
 *     path: 'src/index.ts',
 *     pathByOS: ['src', 'index.ts'],
 *     pathFull: 'packages/scripts/src/index.ts',
 *     date: '2024-03-20 12:00:00',
 *     status: undefined
 *   },
 *   ...
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getlistporcelain`,children:c.jsx(t.code,{children:`getListPorcelain`})}),`
`,c.jsxs(t.p,{children:[`Retrieves the current status of files in the repository using the `,c.jsx(t.code,{children:`--porcelain`}),` format. This includes changes in the working tree and the index.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filter?: (file: string) => boolean`}),` — A callback function to filter the resulting status list.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`GitFileList`}),` — An array of `,c.jsx(t.code,{children:`GitFileItem`}),` objects, each containing a `,c.jsx(t.code,{children:`status`}),` field.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const status = GitRead.getListPorcelain()
/**
 * [
 *   {
 *     path: 'src/classes/GitRead.ts',
 *     pathByOS: ['src', 'classes', 'GitRead.ts'],
 *     pathFull: 'packages/scripts/src/classes/GitRead.ts',
 *     date: '2024-03-21 10:30:00',
 *     status: 'M'
 *   },
 *   ...
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getlistunique`,children:c.jsx(t.code,{children:`getListUnique`})}),`
`,c.jsxs(t.p,{children:[`Orchestrates a merge between the tracked files (`,c.jsx(t.code,{children:`getList`}),`) and the current status (`,c.jsx(t.code,{children:`getListPorcelain`}),`). It ensures each file is represented only once, prioritizing status information if available.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filter: (file: string) => boolean`}),` — Required callback function to filter the unified list.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`GitFileList`}),` — A deduplicated list of files combining baseline and changed states.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const unique = GitRead.getListUnique((f) => f.includes('src/'))
/**
 * [
 *   {
 *     path: 'src/main.ts',
 *     pathByOS: ['src', 'main.ts'],
 *     pathFull: 'packages/scripts/src/main.ts',
 *     date: '2024-03-19 15:45:00',
 *     status: 'A'
 *   }
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getlistbydirectory`,children:c.jsx(t.code,{children:`getListByDirectory`})}),`
`,c.jsxs(t.p,{children:[`A convenience method for retrieving unique file lists specifically from a given directory, filtered to include only `,c.jsx(t.code,{children:`.ts`}),` files and excluding `,c.jsx(t.code,{children:`.test.ts`}),` files.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`directory: string | RegExp`}),` — The target directory path or a pattern to match against file paths.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`GitFileList`})]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const classes = GitRead.getListByDirectory('/classes/')
/**
 * [
 *   {
 *     path: 'classes/GitRead.ts',
 *     ...
 *   }
 * ]
 */
`})}),`
`,c.jsx(t.h2,{id:`utility-methods`,children:`Utility Methods`}),`
`,c.jsx(t.h3,{id:`getclasseslist`,children:c.jsx(t.code,{children:`getClassesList`})}),`
`,c.jsxs(t.p,{children:[`Gets all non-test TypeScript files in the `,c.jsx(t.code,{children:`/classes/`}),` directory.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const classes = GitRead.getClassesList()
/**
 * [
 *   {
 *     path: 'classes/GitRead.ts',
 *     pathByOS: ['classes', 'GitRead.ts'],
 *     pathFull: 'packages/scripts/src/classes/GitRead.ts',
 *     date: '2024-03-21 10:30:00',
 *     status: undefined
 *   },
 *   ...
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getfunctionslist`,children:c.jsx(t.code,{children:`getFunctionsList`})}),`
`,c.jsxs(t.p,{children:[`Gets all non-test TypeScript files in the `,c.jsx(t.code,{children:`/functions/`}),` directory.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const funcs = GitRead.getFunctionsList()
/**
 * [
 *   {
 *     path: 'functions/myFunction.ts',
 *     pathByOS: ['functions', 'myFunction.ts'],
 *     pathFull: 'packages/scripts/src/functions/myFunction.ts',
 *     date: '2024-03-20 15:00:00',
 *     status: undefined
 *   }
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getfilespath`,children:c.jsx(t.code,{children:`getFilesPath`})}),`
`,c.jsx(t.p,{children:`Returns an array of all tracked file paths in the repository.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const paths = GitRead.getFilesPath()
// ['src/index.ts', 'package.json', ...]
`})}),`
`,c.jsx(t.h3,{id:`getfilesporcelain`,children:c.jsx(t.code,{children:`getFilesPorcelain`})}),`
`,c.jsxs(t.p,{children:[`Returns the raw output of `,c.jsx(t.code,{children:`git status --porcelain`}),` as an array of strings.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const porcelain = GitRead.getFilesPorcelain()
// [' M src/index.ts', '?? new-file.txt']
`})}),`
`,c.jsx(t.h3,{id:`getfiledate`,children:c.jsx(t.code,{children:`getFileDate`})}),`
`,c.jsx(t.p,{children:`Returns the date of the last commit for a specific file.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filePath: string`}),` — The path to the target file.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const date = GitRead.getFileDate('src/index.ts')
// '2024-03-20 12:00:00 +0300'
`})}),`
`,c.jsx(t.h3,{id:`getdirprefix`,children:c.jsx(t.code,{children:`getDirPrefix`})}),`
`,c.jsx(t.p,{children:`Returns the current directory's prefix within the Git repository.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const prefix = GitRead.getDirPrefix()
// 'packages/scripts/'
`})}),`
`,c.jsx(t.h3,{id:`getdate`,children:c.jsx(t.code,{children:`getDate`})}),`
`,c.jsx(t.p,{children:`Formats a date string into a standardized full format.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date?: string`}),` — The date string to format (optional).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const formatted = GitRead.getDate('2024-03-20')
// '2024-03-20 00:00:00'
`})}),`
`,c.jsx(t.h3,{id:`filterbydirectory`,children:c.jsx(t.code,{children:`filterByDirectory`})}),`
`,c.jsxs(t.p,{children:[`Filters a `,c.jsx(t.code,{children:`GitFileList`}),` to include only items that belong to the current directory prefix.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: GitFileList`}),` — The list of files to filter.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const filtered = GitRead.filterByDirectory(myList)
`})}),`
`,c.jsx(t.h3,{id:`mergeunique`,children:c.jsx(t.code,{children:`mergeUnique`})}),`
`,c.jsxs(t.p,{children:[`Merges two `,c.jsx(t.code,{children:`GitFileList`}),` arrays, ensuring each file path is unique.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listA: GitFileList`}),` — First list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listB: GitFileList`}),` — Second list.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const merged = GitRead.mergeUnique(list1, list2)
`})}),`
`,c.jsx(t.h3,{id:`splitpath`,children:c.jsx(t.code,{children:`splitPath`})}),`
`,c.jsx(t.p,{children:`Splits a file path string into an array of path segments.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — The path to split.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const parts = GitRead.splitPath('src/classes/GitRead.ts')
// ['src', 'classes', 'GitRead.ts']
`})}),`
`,c.jsx(t.h2,{id:`data-structures`,children:`Data Structures`}),`
`,c.jsx(t.h3,{id:`gitfileitem`,children:c.jsx(t.code,{children:`GitFileItem`})}),`
`,c.jsx(t.p,{children:`The primary object representing a file's state in Git:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — The relative path to the file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathByOS: string[]`}),` — The file path split into system-agnostic segments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathFull: string`}),` — The full path including any repository-wide directory prefixes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date: string`}),` — The last modification date (standardized).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: GitStatus`}),` — The Git status code (e.g., `,c.jsx(t.code,{children:`'M'`}),`, `,c.jsx(t.code,{children:`'A'`}),`, `,c.jsx(t.code,{children:`'??'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`gitstatus`,children:c.jsx(t.code,{children:`GitStatus`})}),`
`,c.jsx(t.p,{children:`Enum representing common Git status codes:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`MODIFIED`}),` (`,c.jsx(t.code,{children:`'M'`}),`) — Existing file has been changed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ADDED`}),` (`,c.jsx(t.code,{children:`'A'`}),`) — New file added to the index.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DELETED`}),` (`,c.jsx(t.code,{children:`'D'`}),`) — File has been removed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UNTRACKED`}),` (`,c.jsx(t.code,{children:`'??'`}),`) — New file not yet tracked by Git.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`RENAMED`}),` (`,c.jsx(t.code,{children:`'R'`}),`) — File has been moved or renamed.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`getting-modified-files`,children:`Getting Modified Files`}),`
`,c.jsx(t.p,{children:`Retrieve a list of files that have been modified or added to the repository.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GitRead } from '@dxtmisha/scripts'

const modifiedFiles = GitRead.getListPorcelain()
console.log(modifiedFiles)
`})}),`
`,c.jsx(t.h3,{id:`filtering-classes`,children:`Filtering Classes`}),`
`,c.jsx(t.p,{children:`Get only the class files for a specific module.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const componentClasses = GitRead.getListUnique(
  (file) => file.includes('packages/ui/src/classes/')
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};