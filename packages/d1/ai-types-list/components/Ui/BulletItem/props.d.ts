// md5:51e74d0b761bf551ac40b06dbe8cf707 true
import { type BulletItemPropsBasic } from '@dxtmisha/constructor/BulletItem';
export declare const propsValues: {
    size: string[];
    palette: string[];
};
type PropsToken = {
    size?: 'sm' | 'md' | 'lg';
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};
/** BulletItem component properties. @keywords bullet, item, props */
export type BulletItemProps = BulletItemPropsBasic & PropsToken;
/** Default property values. @keywords bullet, defaults */
export declare const defaults: Record<never, never>;