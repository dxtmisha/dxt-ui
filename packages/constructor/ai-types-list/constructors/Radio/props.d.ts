// md5:6eedc0c3b19784b093e92e46cb8dd067 true
type RadioPropsToken = {
  block?: boolean;
  adaptive?: 'rightAlways';
  container?: boolean;
  required?: boolean;
  itemCenter?: boolean;
  focus?: boolean;
  disabled?: boolean;
};

export type RadioPropsBasic<
  Image extends ImagePropsBasic = ImagePropsBasic,
  FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic,
  FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic,
  Progress extends ProgressPropsBasic = ProgressPropsBasic
> = CheckboxPropsBasic<Image, FieldMessage, FieldCounter, Progress>;

export type RadioProps = RadioPropsBasic & RadioPropsToken;

/** Default property values for the Radio component. @keywords radio, defaults */
export declare const defaultsRadio: {
  block: boolean;
  itemCenter: boolean;
  modelValue: undefined;
  value: undefined;
  valueVariant: undefined;
  valueVariantHide: string;
};