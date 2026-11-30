// md5:2cc8e83007aa5cf36dd41f78aadc049c true
import type { ConstrClass } from '@dxtmisha/functional';

export type TabItemComponents = IconComponentInclude & BadgeComponentInclude & ProgressComponentInclude & RippleComponentInclude;

export type TabItemEmits = EventClickEmits;

export interface TabItemExpose extends EventClickExpose {}

export interface TabItemSlots extends LabelSlots {}

export type TabItemClasses = {
  main: ConstrClass;
  label: string;
  icon: string;
  badge: string;
  loading: string;
};