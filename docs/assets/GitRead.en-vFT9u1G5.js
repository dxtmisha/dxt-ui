import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/GitRead - Git Repository Reader`}),`
`,c.jsx(n.h1,{id:`gitread-class`,children:`GitRead Class`}),`
`,c.jsx(n.p,{children:`A powerful utility class for interacting with a Git repository. It provides high-level methods to retrieve file lists, commit dates, status information in porcelain format, and more.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`File Discovery`}),` — retrieves all tracked files in the current repository or filtered by specific directories.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Status Reporting`}),` — parses `,c.jsx(n.code,{children:`git status --porcelain`}),` to identify modified, added, or untracked files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Commit History`}),` — extracts the last modification date for individual files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Management`}),` — handles relative paths and directory prefixes within the repository structure.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`core-methods`,children:`Core Methods`}),`
`,c.jsx(n.h3,{id:`getlist`,children:c.jsx(n.code,{children:`getList`})}),`
`,c.jsx(n.p,{children:`Retrieves a simplified list of all tracked files in the current repository HEAD, including basic metadata like modified dates.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filter?: (file: string) => boolean`}),` — A callback function to include only files that match specific criteria.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`GitFileList`}),` — An array of `,c.jsx(n.code,{children:`GitFileItem`}),` objects representing the tracked files.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const files = GitRead.getList((f) => f.endsWith('.ts'))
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
`,c.jsx(n.h3,{id:`getlistporcelain`,children:c.jsx(n.code,{children:`getListPorcelain`})}),`
`,c.jsxs(n.p,{children:[`Retrieves the current status of files in the repository using the `,c.jsx(n.code,{children:`--porcelain`}),` format. This includes changes in the working tree and the index.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filter?: (file: string) => boolean`}),` — A callback function to filter the resulting status list.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`GitFileList`}),` — An array of `,c.jsx(n.code,{children:`GitFileItem`}),` objects, each containing a `,c.jsx(n.code,{children:`status`}),` field.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const status = GitRead.getListPorcelain()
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
`,c.jsx(n.h3,{id:`getlistunique`,children:c.jsx(n.code,{children:`getListUnique`})}),`
`,c.jsxs(n.p,{children:[`Orchestrates a merge between the tracked files (`,c.jsx(n.code,{children:`getList`}),`) and the current status (`,c.jsx(n.code,{children:`getListPorcelain`}),`). It ensures each file is represented only once, prioritizing status information if available.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filter: (file: string) => boolean`}),` — Required callback function to filter the unified list.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`GitFileList`}),` — A deduplicated list of files combining baseline and changed states.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const unique = GitRead.getListUnique((f) => f.includes('src/'))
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
`,c.jsx(n.h3,{id:`getlistbydirectory`,children:c.jsx(n.code,{children:`getListByDirectory`})}),`
`,c.jsxs(n.p,{children:[`A convenience method for retrieving unique file lists specifically from a given directory, filtered to include only `,c.jsx(n.code,{children:`.ts`}),` files and excluding `,c.jsx(n.code,{children:`.test.ts`}),` files.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`directory: string | RegExp`}),` — The target directory path or a pattern to match against file paths.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`GitFileList`})]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const classes = GitRead.getListByDirectory('/classes/')
/**
 * [
 *   {
 *     path: 'classes/GitRead.ts',
 *     ...
 *   }
 * ]
 */
`})}),`
`,c.jsx(n.h2,{id:`utility-methods`,children:`Utility Methods`}),`
`,c.jsx(n.h3,{id:`getclasseslist`,children:c.jsx(n.code,{children:`getClassesList`})}),`
`,c.jsxs(n.p,{children:[`Gets all non-test TypeScript files in the `,c.jsx(n.code,{children:`/classes/`}),` directory.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const classes = GitRead.getClassesList()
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
`,c.jsx(n.h3,{id:`getfunctionslist`,children:c.jsx(n.code,{children:`getFunctionsList`})}),`
`,c.jsxs(n.p,{children:[`Gets all non-test TypeScript files in the `,c.jsx(n.code,{children:`/functions/`}),` directory.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const funcs = GitRead.getFunctionsList()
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
`,c.jsx(n.h3,{id:`getfilespath`,children:c.jsx(n.code,{children:`getFilesPath`})}),`
`,c.jsx(n.p,{children:`Returns an array of all tracked file paths in the repository.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const paths = GitRead.getFilesPath()
// ['src/index.ts', 'package.json', ...]
`})}),`
`,c.jsx(n.h3,{id:`getfilesporcelain`,children:c.jsx(n.code,{children:`getFilesPorcelain`})}),`
`,c.jsxs(n.p,{children:[`Returns the raw output of `,c.jsx(n.code,{children:`git status --porcelain`}),` as an array of strings.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const porcelain = GitRead.getFilesPorcelain()
// [' M src/index.ts', '?? new-file.txt']
`})}),`
`,c.jsx(n.h3,{id:`getfiledate`,children:c.jsx(n.code,{children:`getFileDate`})}),`
`,c.jsx(n.p,{children:`Returns the date of the last commit for a specific file.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filePath: string`}),` — The path to the target file.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const date = GitRead.getFileDate('src/index.ts')
// '2024-03-20 12:00:00 +0300'
`})}),`
`,c.jsx(n.h3,{id:`getdirprefix`,children:c.jsx(n.code,{children:`getDirPrefix`})}),`
`,c.jsx(n.p,{children:`Returns the current directory's prefix within the Git repository.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const prefix = GitRead.getDirPrefix()
// 'packages/scripts/'
`})}),`
`,c.jsx(n.h3,{id:`getdate`,children:c.jsx(n.code,{children:`getDate`})}),`
`,c.jsx(n.p,{children:`Formats a date string into a standardized full format.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date?: string`}),` — The date string to format (optional).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const formatted = GitRead.getDate('2024-03-20')
// '2024-03-20 00:00:00'
`})}),`
`,c.jsx(n.h3,{id:`filterbydirectory`,children:c.jsx(n.code,{children:`filterByDirectory`})}),`
`,c.jsxs(n.p,{children:[`Filters a `,c.jsx(n.code,{children:`GitFileList`}),` to include only items that belong to the current directory prefix.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: GitFileList`}),` — The list of files to filter.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const filtered = GitRead.filterByDirectory(myList)
`})}),`
`,c.jsx(n.h3,{id:`mergeunique`,children:c.jsx(n.code,{children:`mergeUnique`})}),`
`,c.jsxs(n.p,{children:[`Merges two `,c.jsx(n.code,{children:`GitFileList`}),` arrays, ensuring each file path is unique.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listA: GitFileList`}),` — First list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listB: GitFileList`}),` — Second list.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const merged = GitRead.mergeUnique(list1, list2)
`})}),`
`,c.jsx(n.h3,{id:`splitpath`,children:c.jsx(n.code,{children:`splitPath`})}),`
`,c.jsx(n.p,{children:`Splits a file path string into an array of path segments.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — The path to split.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const parts = GitRead.splitPath('src/classes/GitRead.ts')
// ['src', 'classes', 'GitRead.ts']
`})}),`
`,c.jsx(n.h2,{id:`data-structures`,children:`Data Structures`}),`
`,c.jsx(n.h3,{id:`gitfileitem`,children:c.jsx(n.code,{children:`GitFileItem`})}),`
`,c.jsx(n.p,{children:`The primary object representing a file's state in Git:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — The relative path to the file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathByOS: string[]`}),` — The file path split into system-agnostic segments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathFull: string`}),` — The full path including any repository-wide directory prefixes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date: string`}),` — The last modification date (standardized).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: GitStatus`}),` — The Git status code (e.g., `,c.jsx(n.code,{children:`'M'`}),`, `,c.jsx(n.code,{children:`'A'`}),`, `,c.jsx(n.code,{children:`'??'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`gitstatus`,children:c.jsx(n.code,{children:`GitStatus`})}),`
`,c.jsx(n.p,{children:`Enum representing common Git status codes:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`MODIFIED`}),` (`,c.jsx(n.code,{children:`'M'`}),`) — Existing file has been changed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ADDED`}),` (`,c.jsx(n.code,{children:`'A'`}),`) — New file added to the index.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DELETED`}),` (`,c.jsx(n.code,{children:`'D'`}),`) — File has been removed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UNTRACKED`}),` (`,c.jsx(n.code,{children:`'??'`}),`) — New file not yet tracked by Git.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`RENAMED`}),` (`,c.jsx(n.code,{children:`'R'`}),`) — File has been moved or renamed.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`getting-modified-files`,children:`Getting Modified Files`}),`
`,c.jsx(n.p,{children:`Retrieve a list of files that have been modified or added to the repository.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GitRead } from '@dxtmisha/scripts'

const modifiedFiles = GitRead.getListPorcelain()
console.log(modifiedFiles)
`})}),`
`,c.jsx(n.h3,{id:`filtering-classes`,children:`Filtering Classes`}),`
`,c.jsx(n.p,{children:`Get only the class files for a specific module.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const componentClasses = GitRead.getListUnique(
  (file) => file.includes('packages/ui/src/classes/')
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};