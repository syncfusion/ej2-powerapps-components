import { IDataOptions } from "@syncfusion/ej2-react-pivotview";

/**
 * Specifies PivotView property interface.  
 */
export interface ISfPivotView {
  dataSource: ComponentFramework.PropertyTypes.DataSet;
  pivotViewConfig: string | undefined;
  width: string | number;
  height: string | number;
  isTestHarness: boolean;
  handleEventAction: (eventArgs: any, customErrorMessage?: string) => void;
}

/**
 * Represents the configuration options for the PivotView component.
 */
export interface IPivotViewConfig {
  dataSourceSettings: IDataOptions;
}

/**
 * Specifies the record interface.
 */
export interface Record {
  [key: string]: any;
}

export interface IUserSettings extends ComponentFramework.UserSettings {
  locale: string;
}