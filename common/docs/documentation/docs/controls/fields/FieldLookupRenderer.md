# FieldLookupRenderer control

This control renders lookup values. Each lookup item is clickable. Click on the lookup item leads to opening of referenced item's display form.

**Note:** this control displays correctly starting with SharePoint Framework v1.4

![FieldLookupRenderer control output](../../assets/FieldLookupRenderer.png)
![FieldLookupRenderer dialog](../../assets/FieldLookupRendererDialog.png)

## Covered Fields

- Lookup (single, multi)

## How to use this control in your solutions

- Check that you installed the `@pnp/spfx-controls-react` dependency. Check out the [getting started](../../index.md#getting-started) page for more information about installing the dependency.
- Import the following modules to your component:

```TypeScript
import { FieldLookupRenderer } from "@pnp/spfx-controls-react/lib/FieldLookupRenderer";
```

- Use the `FieldLookupRenderer` control in your code as follows:

```TypeScript
<FieldLookupRenderer lookups={event.fieldValue} fieldId={'<field-guid>'} context={this.context} className={'some-class'} cssProps={{ background: '#f00' }} />
```

## Implementation

The FieldLookupRenderer component can be configured with the following properties:

| Property | Type | Required | Description |
| ---- | ---- | ---- | ---- |
| cssProps | React.CSSProperties | no | CSS styles to apply to the renderer. |
| className | ICssInput | no | CSS classes to apply to the renderer. |
| lookups | ISPFieldLookupValue[] | yes | Lookup field values. |
| dispFormUrl | string  | no | Url of Display form for the list that is referenced by the lookup. |
| onClick | (args: IFieldLookupClickEventArgs) => void | no | Custom event handler of lookup item click. If not set the dialog with Display Form will be shown. |
| fieldId | string | no | Field's id. |
| context | IContext | no | Customizer context. Must be provided if `fieldId` is set. |

![](https://telemetry.sharepointpnp.com/sp-dev-fx-controls-react/wiki/controls/fields/FieldLookupRenderer)
