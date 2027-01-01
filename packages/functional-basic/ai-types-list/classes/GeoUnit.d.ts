// md5:2670e70e5a76bf10193511089ceaa8dd true
/** Localized unit formatting and automatic metric-to-local conversions per locale. @keywords GeoUnit units conversion locale formatting metric */
export declare class GeoUnit {
  /** Creates a GeoUnit instance for a locale code. @keywords constructor locale country language */
  constructor(code?: string);
  /** Returns cached GeoUnit instance for a locale. @keywords getInstance cache locale singleton */
  static getInstance(code?: string): GeoUnit;
  /** Returns the standard location code. @keywords location code locale */
  getLocation(): string;
  /** Returns target unit for a source unit if locale conversion is supported. @keywords target unit locale conversion */
  getTargetUnit(sourceUnit: string): string;
  /** Sets max cached instances; clears cache when exceeded. @keywords cache max setMaxItems */
  static setMaxItems(max?: number): void;
  /** Formats celsius, converting to fahrenheit for locale if overridden. @keywords celsius fahrenheit temperature format */
  celsius(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
  /** Converts celsius to fahrenheit for locale if overridden, returning a number. @keywords celsius fahrenheit temperature convert number */
  celsiusNumber(value: NumberOrString): number;
  /** Formats centimeter, converting to inches for locale if overridden. @keywords centimeter inches length format */
  centimeter(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
  /** Converts centimeter to inches for locale if overridden, returning a number. @keywords centimeter inches length convert number */
  centimeterNumber(value: NumberOrString): number;
  /** Formats a value for a unit with locale conversion and formatting. @keywords format unit locale conversion */
  format(value: NumberOrString, unit: string, options?: Intl.NumberFormatOptions): string;
  /** Formats gram, converting to ounces for locale if overridden. @keywords gram ounces weight mass format */
  gram(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
  /** Converts gram to ounces for locale if overridden, returning a number. @keywords gram ounces weight mass convert number */
  gramNumber(value: NumberOrString): number;
  /** Formats hectare, converting to acres for locale if overridden. @keywords hectare acres area format */
  hectare(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
  /** Converts hectare to acres for locale if overridden, returning a number. @keywords hectare acres area convert number */
  hectareNumber(value: NumberOrString): number;
  /** Formats kilogram, converting to pounds for locale if overridden. @keywords kilogram pounds weight mass format */
  kilogram(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
  /** Converts kilogram to pounds for locale if overridden, returning a number. @keywords kilogram pounds weight mass convert number */
  kilogramNumber(value: NumberOrString): number;
  /** Formats kilometer, converting to miles for locale if overridden. @keywords kilometer miles distance length format */
  kilometer(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
  /** Converts kilometer to miles for locale if overridden, returning a number. @keywords kilometer miles distance length convert number */
  kilometerNumber(value: NumberOrString): number;
  /** Formats kilometer per hour, converting to miles per hour for locale if overridden. @keywords kilometerPerHour mph speed format */
  kilometerPerHour(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
  /** Converts kilometer per hour to miles per hour for locale if overridden, returning a number. @keywords kilometerPerHour mph speed convert number */
  kilometerPerHourNumber(value: NumberOrString): number;
  /** Formats liter, converting to gallons for locale if overridden. @keywords liter gallons volume format */
  liter(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
  /** Converts liter to gallons for locale if overridden, returning a number. @keywords liter gallons volume convert number */
  literNumber(value: NumberOrString): number;
  /** Formats meter, converting to feet for locale if overridden. @keywords meter feet length distance format */
  meter(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
  /** Converts meter to feet for locale if overridden, returning a number. @keywords meter feet length distance convert number */
  meterNumber(value: NumberOrString): number;
  /** Formats milliliter, converting to fluid ounces for locale if overridden. @keywords milliliter fluid ounces volume format */
  milliliter(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
  /** Converts milliliter to fluid ounces for locale if overridden, returning a number. @keywords milliliter fluid ounces volume convert number */
  milliliterNumber(value: NumberOrString): number;
  /** Formats millimeter, converting to inches for locale if overridden. @keywords millimeter inches length format */
  millimeter(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
  /** Converts millimeter to inches for locale if overridden, returning a number. @keywords millimeter inches length convert number */
  millimeterNumber(value: NumberOrString): number;
  /** Formats square meter, converting to square feet for locale if overridden. @keywords squareMeter square feet area format */
  squareMeter(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
  /** Converts square meter to square feet for locale if overridden, returning a number. @keywords squareMeter square feet area convert number */
  squareMeterNumber(value: NumberOrString): number;
  /** Formats tonne, converting to short tons for locale if overridden. @keywords tonne short tons weight mass format */
  tonne(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
  /** Converts tonne to short tons for locale if overridden, returning a number. @keywords tonne short tons weight mass convert number */
  tonneNumber(value: NumberOrString): number;
  /** Converts a value for a unit per locale without formatting. @keywords toNumber convert unit locale number */
  toNumber(value: NumberOrString, unit: string): number;
  /** Returns localized unit label for a metric unit per locale. @keywords unit label symbol locale metric */
  unit(unit: string, options?: Intl.NumberFormatOptions, value?: NumberOrString): string;
}