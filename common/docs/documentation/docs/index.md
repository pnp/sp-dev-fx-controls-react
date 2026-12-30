# Reusable React controls for your SharePoint Framework solutions

![](https://img.shields.io/npm/v/@pnp/spfx-controls-react.svg)

This repository provides developers with a set of reusable React controls that can be used in SharePoint Framework (SPFx) solutions. The project provides controls for building web parts and extensions.

![Placeholder example](./assets/placeholder-intro.png)

!!! attention
    v4 requires SPFx 1.24.1 or later and React 18. To upgrade an existing solution, follow [Migrating from v3 to v4](./guides/migrate-to-v4.md).

## Library Versions

Use the version of the library that matches the SPFx version of your project:

| Version | SPFx version | Fluent UI version | SharePoint version | Comments |
| ------- | ------------ | ----------------- | ------------------ | -------- |
| `v4` | `1.24.1` or later | `8.106.4` and v9 | Online | The current version. Requires React 18. |
| `v3` | `1.12.0` to `1.23.2` | `8.106.4` and v9 in `3.26.0` | Online | Use it if you can't upgrade to SPFx `1.24.1` yet. Each v3 version is built for a specific SPFx version, see the [compatibility table](./guides/mpa.md#version-compatibility). |
| `v2` | `1.11.0` | `6.214.0` | Online | **The last version is 2.9.0**.<br>We strongly recommend to update. |
| `v1` | `1.3.0` or later | `5.131.0` | On-Prem | The version for SharePoint On-Prem 2016 and 2019. Be aware that the controls might not work in solutions you're building for on-premises as SharePoint On-Prem is based on SPFx `1.1.0`. |

!!! note
    Moving from an older version? See also [Migrating from v1 to v2](./guides/migrate-from-v1.md).

## Getting started

### Installation

To get started you have to install the following dependency to your project: `@pnp/spfx-controls-react`.

Enter the following command to install the dependency to your project:

```bash
npm install @pnp/spfx-controls-react --save --save-exact
```

### Configuration

!!! note
    Since `v1.4.0` the localized resource path will automatically be configured during the dependency installing.

Once the package is installed, you will have to configure the resource file of the controls to be used in your project. You can do this by opening the `config/config.json` and adding the following line to the `localizedResources` property:

```json
"ControlStrings": "node_modules/@pnp/spfx-controls-react/lib/loc/{locale}.js"
```

## Telemetry

All controls gather telemetry to verify the usage. Only the name of the control and related data gets captured.

> More information about the service that we are using for this can be found here: [PnP Telemetry Proxy](https://github.com/pnp/telemetry-proxy-node).

Since version `1.17.0` it is possible to opt-out of the telemetry by adding the following code to your web part:

```typescript
import PnPTelemetry from "@pnp/telemetry-js";
...
const telemetry = PnPTelemetry.getInstance();
telemetry.optOut();
```

## Available controls

The following controls are currently available:

- [AccessibleAccordion](./controls/AccessibleAccordion.md) (renders an accordion. React `AccessibleAccordion`-based implementation)
- [Accordion](./controls/Accordion.md) (renders an accordion)
- [AdaptiveCardHost](./controls/AdaptiveCardHost.md) (renders Adaptive Cards)
- [AdaptiveCardDesignerHost](./controls/AdaptiveCardDesignerHost.md) (renders Adaptive Cards Designer)
- [AnimatedDialog](./controls/AnimatedDialog.md) (animated dialog control)
- [Calendar](./controls/Calendar.md) (shows events in a month, week or day view)
- [Carousel](./controls/Carousel.md) (displays children elements with 'previous/next element' options)
- [Charts](./controls/ChartControl.md) (makes it easy to integrate [Chart.js](https://www.chartjs.org/) charts into web part)
- [ComboBoxListItemPicker](./controls/ComboBoxListItemPicker.md) (allows to select one or more items from a list)
- [ContentTypePicker](./controls/ContentTypePicker.md) (control to pick a content type)
- [Dashboard](./controls/Dashboard.md) (renders dashboard in Microsoft Teams)
- [DateTimePicker](./controls/DateTimePicker.md) (DateTime Picker)
- [DetailsList](./controls/DetailsList.md) (control for rendering detailed lists)
- [DragDropFiles](./controls/DragDropFiles.md) (allows drag and drop of files in selected areas)
- [DynamicForm](./controls/DynamicForm.md) (Dynamic Form component)
- [EnhancedThemeProvider](./controls/EnhancedThemeProvider.md) (enhanced version of Fluent UI Theme Provider control used to improve support for themes and fonts when creating Tab or Personal App in SPFx for Teams or creating Isolated Web Parts)
- [FieldCollectionData](./controls/FieldCollectionData.md) (gives the ability to insert a list / collection data which can be used in your web part / application customizer)
- [FieldPicker](./controls/FieldPicker.md) (control to pick one or multiple fields from a list or a site)
- [FilePicker](./controls/FilePicker.md) (control that allows to browse and select a file from various places)
- [FileTypeIcon](./controls/FileTypeIcon.md) (shows the icon of a specified file path or application)
- [FilterBar](./controls/FilterBar.md) (control that renders filters in a similar way to modern lists)
- [FolderExplorer](./controls/FolderExplorer.md) (control that allows to browse the folders and sub-folders from a root folder)
- [FolderPicker](./controls/FolderPicker.md) (control that allows to browse and select a folder)
- [GridLayout](./controls/GridLayout.md) (control that renders a responsive grid layout for your web parts)
- [GroupPicker](./controls/GroupPicker.md) (control to pick one or multiple Microsoft 365 or security groups)
- [HoverReactionsBar](./controls/HoverReactionsBar.md) (control that allows to select an emoji from emoji bar or select from picker)
- [IconPicker](./controls/IconPicker.md) (control that allows to search and select an icon from the Fluent UI icons)
- [IFrameDialog](./controls/IFrameDialog.md) (renders a Dialog with an iframe as a content)
- [IFramePanel](./controls/IFramePanel.md) (renders a Panel with an iframe as a content)
- [ImagePicker](./controls/ImagePicker.md) (control that allows to search and select or upload image from SharePoint, OneDrive or Stock Images)
- [KPIControl](./controls/KPIControl.md) (renders cards that show the progress of key performance indicators)
- [ListItemAttachments](./controls/ListItemAttachments.md) (manages list item attachments)
- [ListItemComments](./controls/ListItemComments.md) (manages list item comments similarly to out-of-the box experience)
- [ListItemPicker](./controls/ListItemPicker.md) (allows to select one or more items from a list)
- [ListPicker](./controls/ListPicker.md) (allows to select one or multiple available lists/libraries of the current site)
- [ListToolbar](./controls/ListToolbar.md) (toolbar for lists and data grids, with grouping and an overflow menu)
- [ListView](./controls/ListView.md) (List view control)
- [ListView: add a contextual menu](./controls/ListView.ContextualMenu.md) (example of a menu for list view items)
- [LivePersona](./controls/LivePersona.md) (Live Persona control)
- [LocationPicker](./controls/LocationPicker.md) (Location Picker control)
- [Map](./controls/Map.md) (renders a map in a web part)
- [ModernAudio](./controls/ModernAudio.md) (Modern Audio control)
- [ModernTaxonomyPicker](./controls/ModernTaxonomyPicker.md) (Modern Taxonomy Picker)
- [MonacoEditor](./controls/MonacoEditor.md) (Monaco Editor)
- [MyTeams](./controls/MyTeams.md) (My Teams)
- [Pagination](./controls/Pagination.md) (renders a Pagination component which can be used to show limited information of data)
- [PeoplePicker](./controls/PeoplePicker.md) (People Picker)
- [Placeholder](./controls/Placeholder.md) (shows an initial placeholder if the web part has to be configured)
- [Progress](./controls/Progress.md) (shows progress of multiple SEQUENTIALLY executed actions)
- [ProgressStepsIndicator](./controls/ProgressStepsIndicator.md) (shows a progress of steps)
- [RichText](./controls/RichText.md) (provides rich text editing and display capability)
- [SecurityTrimmedControl](./controls/SecurityTrimmedControl.md) (intended to be used when you want to show or hide components based on the user permissions)
- [ShareDialog](./controls/ShareDialog.md) (Share Dialog control)
- [SiteBreadcrumb](./controls/SiteBreadcrumb.md) (Breadcrumb control)
- [SitePicker](./controls/SitePicker.md) (Site Picker control)
- [SPFilePicker](./controls/SPFilePicker.md) (embeds the Microsoft-hosted File Picker for SharePoint and OneDrive)
- [TaxonomyPicker](./controls/TaxonomyPicker.md) (Taxonomy Picker)
- [TeamChannelPicker](./controls/TeamChannelPicker.md) (Team Channel Picker)
- [TeamPicker](./controls/TeamPicker.md) (Team Picker)
- [TermSetNavigation](./controls/TermSetNavigation.md) (control for navigating and selecting a Term from a TermSet)
- [Toolbar](./controls/Toolbar.md) (renders Toolbar in Microsoft Teams)
- [Toast](./controls/Toast.md) (displays zero-configuration Fluent UI notifications)
- [TreeView](./controls/TreeView.md) (Tree View)
- [UploadFiles](./controls/UploadFiles.md) (Upload Files)
- [UserPicker](./controls/UserPicker.md) (control to pick one or more users from Microsoft Entra ID)
- [VariantThemeProvider](./controls/VariantThemeProvider.md) (Variant Theme Provider)
- [ViewPicker](./controls/ViewPicker.md) (View Picker Control)
- [WebPartTitle](./controls/WebPartTitle.md) (Customizable web part title control)
- [WorldMap](./controls/WorldMap.md) (World Map control)

Field customizer controls:

!!! note
    If you want to use these controls in your solution, first check out the start guide for these controls: [using the field controls](./controls/fields/main.md).

- [FieldAttachmentsRenderer](./controls/fields/FieldAttachmentsRenderer.md) (renders Clip icon based on the provided `count` property is defined and greater than 0)
- [FieldDateRenderer](./controls/fields/FieldDateRenderer.md) (renders date string as a simple text)
- [FieldFileTypeRenderer](./controls/fields/FieldFileTypeRenderer.md) (renders document or folder icon based on file path)
- [FieldLookupRenderer](./controls/fields/FieldLookupRenderer.md) (renders lookup values)
- [FieldNameRenderer](./controls/fields/FieldNameRenderer.md) (renders document's name as a link)
- [FieldRendererHelper](./controls/fields/FieldRendererHelper.md) (selects the right field control based on the type of the field)
- [FieldTaxonomyRenderer](./controls/fields/FieldTaxonomyRenderer.md) (renders terms from Managed Metadata field)
- [FieldTextRenderer](./controls/fields/FieldTextRenderer.md) (renders simple text)
- [FieldTitleRenderer](./controls/fields/FieldTitleRenderer.md) (renders title either as a simple text or as a link to the Display Form)
- [FieldUrlRenderer](./controls/fields/FieldUrlRenderer.md) (renders Hyperlink or Picture field value as a link or image)
- [FieldUserRenderer](./controls/fields/FieldUserRenderer.md) (renders each referenced user/group as a link on a separate line)

![](https://telemetry.sharepointpnp.com/sp-dev-fx-controls-react/wiki)
