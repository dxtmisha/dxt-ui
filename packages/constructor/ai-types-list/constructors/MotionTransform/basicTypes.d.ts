// md5:1467aa333f7bd53f88d09080237f1d82 true
import type { ConstrBind } from '@dxtmisha/functional';

export type MotionTransformEmitOptions = {
  type: 'head' | 'body' | 'top' | 'script';
  open: boolean;
};

export type MotionTransformClassList = {
  show: string;
  open: string;
  window: string;
  click: string;
  none: string;
  noneGlobal: string;
  close: string;
};

export type MotionTransformStyle = {
  contextWidth: string;
  contextHeight: string;
  headScale: string;
  top: string;
  left: string;
  headWidth: string;
  height: string;
  scale: string;
  headHeight: string;
  bodyHeight: string;
};

/** Slot properties passed to head and body template slots. @keywords slot, control, props */
export type MotionTransformControlItem = {
  isOpen: boolean;
  isShow: boolean;
  classes: MotionTransformClassList;
  idControl: string;
  idBody: string;
  binds: AriaRoleControlPropsInclude;
};

export type MotionTransformComponentInclude = {
  motionTransform?: object;
};

export type MotionTransformEmitsInclude = {
  transform: MotionTransformEmits['transform'];
  transformLite: MotionTransformEmits['transformLite'];
};

export interface MotionTransformExposeInclude extends MotionTransformExpose {
  /** Returns the MotionTransform component instance. @keywords motion, transform, element, instance */
  getMotionTransformElement(): ConstrBind<MotionTransformExpose> | undefined;
}

export interface MotionTransformPropsInclude<MotionTransform extends MotionTransformProps = MotionTransformProps> {
  open?: boolean;
  clickOpen?: boolean;
  autoClose?: boolean;
  motionTransformAttrs?: ConstrBind<MotionTransform>;
}

export declare const __MOTION_TRANSFORM_TYPE_BODY_NAME = "--sys-type-body";