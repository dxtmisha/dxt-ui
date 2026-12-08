// md5:fa2160fde99aca18b9237e87baf170b1 true
import { type DummyPropsBasic } from '@dxtmisha/constructor/Dummy';

export declare const propsValues: {
  size: string[];
  palette: string[];
};

type PropsToken = {
  size?: 'x' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';
  palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};

/** Dummy component properties. @keywords dummy, props */
export type DummyProps = DummyPropsBasic & PropsToken;

/** Default property values. @keywords defaults, dummy */
export declare const defaults: Record<never, never>;