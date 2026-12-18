// md5:d4407a48a7cda310619195aa6ad29bbb true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type AvatarComponents = ImageComponentInclude & BadgeComponentInclude;
export type AvatarEmits = ImageEmitsInclude & EventClickEmits;
export interface AvatarExpose extends EventClickExpose, ConstrExpose<HTMLDivElement, object> {}
export interface AvatarSlots extends LabelSlots {}
export type AvatarClasses = {
    main: ConstrClass;
    label: string;
};