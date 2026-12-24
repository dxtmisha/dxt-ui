// md5:0a086b353498cd4643c0e567fd8c187f true
export declare const propsValues: {
    size: string[];
    palette: string[];
};
type PropsToken = {
    size?: 'sm' | 'md' | 'lg';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for BulletItem, including base props and token options. @keywords bullet item props size palette token */
export type BulletItemProps = BulletItemPropsBasic & PropsToken;
/** Default values for BulletItem properties. @keywords bullet item defaults */
export declare const defaults: Record<never, never>;