// md5:b69e6094c8e31034d0ce1db95338d0e3 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Coordinate array format [top, right, bottom, left] in percentages. @keywords crop, coordinator, bounds */
export type CropAreaCoordinator = [number, number, number, number];
export type CropAreaDirectionSingle = 'top' | 'right' | 'bottom' | 'left';
export type CropAreaDirection = CropAreaDirectionSingle | 'right-top' | 'right-bottom' | 'left-top' | 'left-bottom' | 'center';
export type CropAreaPositionItem = {
  index: number;
  opposite: number;
};
export type CropAreaPositionMap = Record<CropAreaDirectionSingle, CropAreaPositionItem>;
/** Event payload for crop area resize and move interactions. @keywords crop, event, resize */
export interface CropAreaEventParameters {
  direction: CropAreaDirection;
  value: number;
  coordinator: CropAreaCoordinator;
}
export type CropAreaComponentInclude = {
  cropArea?: object;
};
/** Props for embedding CropArea inside parent components. @keywords crop, props, include */
export type CropAreaPropsInclude<CropArea extends CropAreaPropsBasic = CropAreaPropsBasic> = {
  cropAreaAttrs?: ConstrBind<CropArea>;
};
export type CropAreaEmitsInclude = {
  resize: [parameters: CropAreaEventParameters];
};