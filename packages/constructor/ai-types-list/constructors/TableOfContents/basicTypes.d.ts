// md5:ad317bca343cc059658758382ca7a4aa true
/** Table of contents item with id, label, and optional nesting level. @keywords toc heading navigation */
export type TableOfContentsItem = {
    id: string;
    label: string;
    level?: number;
};
/** Component map for including the TableOfContents component. @keywords component map include toc */
export type TableOfContentsComponentInclude = {
    tableOfContents?: object;
};