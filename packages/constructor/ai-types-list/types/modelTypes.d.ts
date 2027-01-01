// md5:a902aa231ae37552e0e057c3d2fbf69d true
import type { MapCoordinates, MapPlaceData, MapType, MapZoom } from '@dxtmisha/maps';
/** v-model update handler; Vue merges it into an array when the consumer also listens to the same event @keywords model update handler v-model array */
export type ModelUpdateHandler<Value> = ((value: Value) => void) | ((value: Value) => void)[];
/** Model value update event signatures @keywords model emits value update v-model events */
export type ModelEmits<Value = string> = {
    'update:value': [value: Value];
    'update:modelValue': [value: Value];
};
/** Model center update event signatures @keywords model emits center update v-model events */
export type ModelEmitsCenter<Value = MapCoordinates | undefined> = {
    'update:center': [value: Value];
    'update:modelCenter': [value: Value];
};
/** Model compact update event signatures @keywords model emits compact update v-model events */
export type ModelEmitsCompact<Value = boolean> = {
    'update:compact': [value: Value];
    'update:modelCompact': [value: Value];
};
/** Model coordinates update event signatures @keywords model emits coordinates update v-model events */
export type ModelEmitsCoordinates<Value = MapCoordinates | undefined> = {
    'update:coordinates': [value: Value];
    'update:modelCoordinates': [value: Value];
};
/** Model country update event signatures @keywords model emits country update v-model events */
export type ModelEmitsCountry<Value = string> = {
    'update:country': [value: Value];
    'update:modelCountry': [value: Value];
};
/** Model digits update event signatures @keywords model emits digits update v-model events */
export type ModelEmitsDigits<Value = string | undefined> = {
    'update:digits': [value: Value];
    'update:modelDigits': [value: Value];
};
/** Model E.164 update event signatures @keywords model emits e164 update v-model events */
export type ModelEmitsE164<Value = string | undefined> = {
    'update:e164': [value: Value];
    'update:modelE164': [value: Value];
};
/** Model files update event signatures @keywords model emits files update v-model events */
export type ModelEmitsFiles<Value = FileList | undefined> = {
    'update:files': [value: Value];
    'update:modelFiles': [value: Value];
};
/** Model loop update event signatures @keywords model emits loop update v-model events */
export type ModelEmitsLoop<Value = boolean> = {
    'update:loop': [value: Value];
    'update:modelLoop': [value: Value];
};
/** Model map type update event signatures @keywords model emits map type update v-model events */
export type ModelEmitsMapType<Value = MapType> = {
    'update:mapType': [value: Value];
    'update:modelMapType': [value: Value];
};
/** Model menu update event signatures @keywords model emits menu update v-model events */
export type ModelEmitsMenu<Value = string | undefined> = {
    'update:menu': [value: Value];
    'update:modelMenu': [value: Value];
};
/** Model muted update event signatures @keywords model emits muted update v-model events */
export type ModelEmitsMuted<Value = boolean> = {
    'update:muted': [value: Value];
    'update:modelMuted': [value: Value];
};
/** Model open update event signatures @keywords model emits open update v-model events */
export type ModelEmitsOpen<Value = boolean> = {
    'update:open': [value: Value];
    'update:modelOpen': [value: Value];
};
/** Model page update event signatures @keywords model emits page update v-model events */
export type ModelEmitsPage<Value = number> = {
    'update:page': [value: Value];
    'update:modelPage': [value: Value];
};
/** Model place update event signatures @keywords model emits place update v-model events */
export type ModelEmitsPlace<Value = MapPlaceData | undefined> = {
    'update:place': [value: Value];
    'update:modelPlace': [value: Value];
};
/** Model playing update event signatures @keywords model emits playing update v-model events */
export type ModelEmitsPlaying<Value = boolean> = {
    'update:playing': [value: Value];
    'update:modelPlaying': [value: Value];
};
/** Model selected update event signatures @keywords model emits selected update v-model events */
export type ModelEmitsSelected<Value = string> = {
    'update:selected': [value: Value];
    'update:modelSelected': [value: Value];
};
/** Model time update event signatures @keywords model emits time update v-model events */
export type ModelEmitsTime<Value = number> = {
    'update:time': [value: Value];
    'update:modelTime': [value: Value];
};
/** Model volume update event signatures @keywords model emits volume update v-model events */
export type ModelEmitsVolume<Value = number> = {
    'update:volume': [value: Value];
    'update:modelVolume': [value: Value];
};
/** Model zoom update event signatures @keywords model emits zoom update v-model events */
export type ModelEmitsZoom<Value = MapZoom> = {
    'update:zoom': [value: Value];
    'update:modelZoom': [value: Value];
};
/** Model value v-model props @keywords model props value v-model */
export type ModelProps<Value = string, EmitsValue = Value> = {
    'modelValue'?: Value;
    'onUpdate:value'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelValue'?: ModelUpdateHandler<EmitsValue>;
};
/** Model center v-model props @keywords model props center v-model */
export type ModelPropsCenter<Value = MapCoordinates | undefined, EmitsValue = Value> = {
    'center'?: Value;
    'modelCenter'?: Value;
    'onUpdate:center'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelCenter'?: ModelUpdateHandler<EmitsValue>;
};
/** Model compact v-model props @keywords model props compact v-model */
export type ModelPropsCompact<Value = boolean, EmitsValue = Value> = {
    'modelCompact'?: Value;
    'onUpdate:compact'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelCompact'?: ModelUpdateHandler<EmitsValue>;
};
/** Model coordinates v-model props @keywords model props coordinates v-model */
export type ModelPropsCoordinates<Value = MapCoordinates | undefined, EmitsValue = Value> = {
    'coordinates'?: Value;
    'modelCoordinates'?: Value;
    'onUpdate:coordinates'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelCoordinates'?: ModelUpdateHandler<EmitsValue>;
};
/** Model country v-model props @keywords model props country v-model */
export type ModelPropsCountry<Value = string, EmitsValue = Value> = {
    'country'?: Value;
    'modelCountry'?: Value;
    'onUpdate:country'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelCountry'?: ModelUpdateHandler<EmitsValue>;
};
/** Model digits v-model props @keywords model props digits v-model */
export type ModelPropsDigits<Value = string | undefined, EmitsValue = Value> = {
    'digits'?: Value;
    'modelDigits'?: Value;
    'onUpdate:digits'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelDigits'?: ModelUpdateHandler<EmitsValue>;
};
/** Model E.164 v-model props @keywords model props e164 v-model */
export type ModelPropsE164<Value = string | undefined, EmitsValue = Value> = {
    'e164'?: Value;
    'modelE164'?: Value;
    'onUpdate:e164'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelE164'?: ModelUpdateHandler<EmitsValue>;
};
/** Model files v-model props @keywords model props files v-model */
export type ModelPropsFiles<Value = FileList | undefined, EmitsValue = Value> = {
    'files'?: Value;
    'modelFiles'?: Value;
    'onUpdate:files'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelFiles'?: ModelUpdateHandler<EmitsValue>;
};
/** Model loop v-model props @keywords model props loop v-model */
export type ModelPropsLoop<Value = boolean, EmitsValue = Value> = {
    'loop'?: Value;
    'modelLoop'?: Value;
    'onUpdate:loop'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelLoop'?: ModelUpdateHandler<EmitsValue>;
};
/** Model map type v-model props @keywords model props map type v-model */
export type ModelPropsMapType<Value = MapType, EmitsValue = Value> = {
    'mapType'?: Value;
    'modelMapType'?: Value;
    'onUpdate:mapType'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelMapType'?: ModelUpdateHandler<EmitsValue>;
};
/** Model menu v-model props @keywords model props menu v-model */
export type ModelPropsMenu<Value = string | undefined, EmitsValue = Value> = {
    'modelMenu'?: Value;
    'onUpdate:menu'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelMenu'?: ModelUpdateHandler<EmitsValue>;
};
/** Model muted v-model props @keywords model props muted v-model */
export type ModelPropsMuted<Value = boolean, EmitsValue = Value> = {
    'muted'?: Value;
    'modelMuted'?: Value;
    'onUpdate:muted'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelMuted'?: ModelUpdateHandler<EmitsValue>;
};
/** Model open v-model props @keywords model props open v-model */
export type ModelPropsOpen<Value = boolean, EmitsValue = Value> = {
    'modelOpen'?: Value;
    'onUpdate:open'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelOpen'?: ModelUpdateHandler<EmitsValue>;
};
/** Model page v-model props @keywords model props page v-model */
export type ModelPropsPage<Value = number, EmitsValue = Value> = {
    'page'?: Value;
    'modelPage'?: Value;
    'onUpdate:page'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelPage'?: ModelUpdateHandler<EmitsValue>;
};
/** Model place v-model props @keywords model props place v-model */
export type ModelPropsPlace<Value = MapPlaceData | undefined, EmitsValue = Value> = {
    'place'?: Value;
    'modelPlace'?: Value;
    'onUpdate:place'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelPlace'?: ModelUpdateHandler<EmitsValue>;
};
/** Model playing v-model props @keywords model props playing v-model */
export type ModelPropsPlaying<Value = boolean, EmitsValue = Value> = {
    'playing'?: Value;
    'modelPlaying'?: Value;
    'onUpdate:playing'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelPlaying'?: ModelUpdateHandler<EmitsValue>;
};
/** Model selected v-model props @keywords model props selected v-model */
export type ModelPropsSelected<Value = string, EmitsValue = Value> = {
    'modelSelected'?: Value;
    'onUpdate:selected'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelSelected'?: ModelUpdateHandler<EmitsValue>;
};
/** Model time v-model props @keywords model props time v-model */
export type ModelPropsTime<Value = number, EmitsValue = Value> = {
    'time'?: Value;
    'modelTime'?: Value;
    'onUpdate:time'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelTime'?: ModelUpdateHandler<EmitsValue>;
};
/** Model volume v-model props @keywords model props volume v-model */
export type ModelPropsVolume<Value = number, EmitsValue = Value> = {
    'volume'?: Value;
    'modelVolume'?: Value;
    'onUpdate:volume'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelVolume'?: ModelUpdateHandler<EmitsValue>;
};
/** Model zoom v-model props @keywords model props zoom v-model */
export type ModelPropsZoom<Value = MapZoom, EmitsValue = Value> = {
    'zoom'?: Value;
    'modelZoom'?: Value;
    'onUpdate:zoom'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelZoom'?: ModelUpdateHandler<EmitsValue>;
};