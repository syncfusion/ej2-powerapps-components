# Syncfusion PowerApps Pivotview Code Component API Reference

Below are the list of public APIs available in Pivotview PowerApps code component.

## Properties

### DataSource (DataSet)

Defines the data source for the Pivotview code component. It specifies the `datasources` that the Pivotview retrieves its data.

### Enable Dark Mode (TwoOptions)

If `enableDarkMode` set to true, then it will enable the dark mode for the Pivotview code component.

### PivotViewConfig (Multiple)

The configuration settings for the Pivotview code component in JSON format. It specifies the `pivotViewConfig` of the Pivotview. The following properties are available in the `pivotViewConfig` object.

- `dataSourceSettings`: Allows the following pivot report information such as rows, columns, values, etc., that are used to render the pivot table and field list.

> [!NOTE]
> The `dataSourceSettings` property is mandatory in `pivotViewConfig` property. because without `dataSourceSettings` property Pivotview component not render. If you want to customize the Pivotview code component, you can use this property to set the configuration settings. Use the JSON format to set the configuration. Checkout the [Pivotview documentation](https://ej2.syncfusion.com/react/documentation/pivotview/getting-started) for more details on the configuration settings.

Defaults to `""`

### Height (Whole.None)

Defines the height of the Pivotview code component. It specifies the height of the Pivotview when rendered in PowerApps table form.

Defaults to `200`

### Event Name (SingleLine.Text)

Defines the event name for the Pivotview code component. It specifies the `event` of the Pivotview. Possible values are `onError`.

### OnError (SingleLine.Text)

Outputs error message when onError is triggered. Use below PowerFx code in the **onChange** property to notify the error message in the canvas application.

```js
If(
    Self.EventName="onError",
    Notify(Self.OnError, NotificationType.Error)
)
```
