# Migrating from v3 to v4

v4 moves the controls to SharePoint Framework (SPFx) 1.24.1 and React 18, and removes the PnPjs, Microsoft Graph Toolkit and `@uifabric` dependencies. All v3 controls are still available, and their import paths (`@pnp/spfx-controls-react/lib/...`) have not changed.

This guide compares v4 with v3.26.0. If you are on an earlier v3 version, also read the [release notes](../about/release-notes.md) of the versions in between.

## What you need to change

Most of the work is the SPFx and React upgrade. In the code that uses the controls, check these cases:

| If your solution... | Do this |
| --- | --- |
| Uses SPFx 1.23 or earlier, or React 17 | [Upgrade SPFx and React](#upgrade-your-solution). v4 does not support them |
| Uses `DynamicForm` with `returnListItemInstanceOnSubmit`, or reads the second argument of `onSubmitted` | [Rename the property and use the item reference](#dynamicform-submission) |
| Imports types from `@pnp/sp` to use them with the controls | [Import them from this library](#public-type-imports) |
| Imports `@pnp/sp`, `@uifabric/*` or `@microsoft/mgt-*` without listing them in its own `package.json` | [Add the package or switch to the replacement](#dependencies) |
| Uses `EnhancedThemeProvider`, `VariantThemeProvider` or `@fluentui/react-theme-provider` | [Check the theme changes](#fluent-ui-theme-provider) |
| Uses `AdaptiveCardHost` inside `EnhancedThemeProvider` | [Check the card's theme](#breaking-changes) |
| Uses `MyTeams` | [Check the permissions and the person card](#microsoft-graph-toolkit) |
| Uses custom actions in `ModernTaxonomyPicker`, `TaxonomyPanelContents` or `TaxonomyTree` | [Check the arguments of the update callback](#taxonomy-update-callback) |

## Requirements

| | v3.26.0 | v4 |
| --- | --- | --- |
| SPFx | 1.23.2 | 1.24.1 or later, below 2.0.0 |
| React | 17.0.1 | 18.3.1 or later, below 19.0.0 |
| `@types/react` | 17.x | 18.2.79 or later, below 19.0.0 |
| Node.js | 22 | 22 (22.14.0 or later), 24 or 26 |

In v4, SPFx and React are peer dependencies. In v3, they were regular dependencies pinned to exact versions. Your project now decides which SPFx and React versions are used.

## Upgrade your solution

1. Upgrade your project to SPFx 1.24.1 or later. The [CLI for Microsoft 365](https://pnp.github.io/cli-microsoft365/cmd/spfx/project/project-upgrade) generates a report with the changes to make: `npx -p @pnp/cli-microsoft365@latest m365 spfx project upgrade --toVersion 1.24.1 --output md`
2. Move your code to React 18. Follow [Upgrade to React 18 in SharePoint Framework 1.24](https://learn.microsoft.com/sharepoint/dev/spfx/react-18-upgrade), which explains how to replace `ReactDom.render` with `createRoot`.
3. Install v4 of the controls: `npm install @pnp/spfx-controls-react@4 --save --save-exact`
4. Go through the table in [What you need to change](#what-you-need-to-change).
5. Build the solution, then test the controls you use on a SharePoint page.

You don't need to change the `ControlStrings` entry in `config/config.json` or your telemetry opt-out code.

## Dependencies

The controls no longer require `@pnp/sp`, `@pnp/common` or `@pnp/odata`. Requests use the SPFx HTTP clients. If your own code uses PnPjs, keep it in your `package.json` at the version you choose.

`@pnp/telemetry-js` is separate from PnPjs and has not changed.

The controls also no longer depend on `@fluentui/react-theme-provider`, `@uifabric/icons`, `@uifabric/react-hooks` or `@uifabric/utilities`. These packages only support React 17 and earlier. If your code imports one of them without listing it in your own `package.json`, switch to the replacement:

| Previous import | Replacement |
| --- | --- |
| `@fluentui/react-theme-provider` | See [Fluent UI theme provider](#fluent-ui-theme-provider) |
| `@uifabric/icons` | `@fluentui/react/lib/Icons` |
| `@uifabric/icons/lib/data/AllIconNames.json` | `@fluentui/font-icons-mdl2/lib/data/AllIconNames.json` |
| `@uifabric/react-hooks` | `@fluentui/react-hooks` |
| `@uifabric/utilities` | `@fluentui/react/lib/Utilities` |

`IconPicker` offers the same icons as before.

## Fluent UI theme provider

`EnhancedThemeProvider`, `VariantThemeProvider` and the controls that read a theme now use the Fluent UI v8 `ThemeProvider` from `@fluentui/react`. Previously they used `@fluentui/react-theme-provider`, which has a separate theme context, so Fluent UI v8 controls inside `EnhancedThemeProvider` got the default theme instead of the provided one. They now get the provided theme, so **some controls may change color**.

### Breaking changes

- **`renderer` is removed** from the `EnhancedThemeProvider` and `VariantThemeProvider` props. The Fluent UI v8 provider always uses `merge-styles`. Delete the prop.
- **`@fluentui/react-theme-provider` no longer shares a theme with this library.** Its `useTheme` and `ThemeContext` do not see the theme from our providers, and our controls do not see the theme from its `ThemeProvider`. Replace its imports as shown below.
- **The provider no longer adds CSS variables** such as `--color-body-background`, `--color-brand-background` or `--body-fontFamily` to its root element, and the theme has no generated `tokens`. Read `palette`, `semanticColors` and `fonts` from the theme instead.
- **`AdaptiveCardHost` now uses the theme of a surrounding provider** when its `theme` property is not set and its theme type is SharePoint. This was always the documented behavior, but it did not work with `EnhancedThemeProvider`. The card is redrawn when that theme changes, which clears unsaved input values. Set the `theme` property to keep a specific theme.

### Reading the theme

Import `useTheme` and `ThemeContext` from this library:

```tsx
// Before
import { useTheme, ThemeContext } from "@fluentui/react-theme-provider";

// After
import { useTheme, ThemeContext } from "@pnp/spfx-controls-react/lib/EnhancedThemeProvider";
```

Avoid importing them from `@fluentui/react` for this purpose. This library pins `@fluentui/react` 8.106.4 and SPFx 1.24 requires 8.125.0 or later, so a project normally has two copies, each with its own `ThemeContext`. Inside our providers:

| What you use | Theme it gets |
| --- | --- |
| `useTheme` or `ThemeContext` from this library | The theme from our provider |
| Fluent UI v8 controls from your copy of `@fluentui/react` | The theme from our provider |
| `useTheme` from your copy of `@fluentui/react` | The theme from our provider, unless a `ThemeProvider` from your copy is also an ancestor. Then it gets that provider's theme, even if ours is closer |
| `ThemeContext` from your copy of `@fluentui/react` | `undefined`, or the theme of a `ThemeProvider` from your copy |

This relies on both copies sharing one `@fluentui/utilities` package, which is what npm installs by default.

To theme this library's controls, wrap them in `EnhancedThemeProvider` or `VariantThemeProvider`. With a `ThemeProvider` from a different copy of `@fluentui/react`, `Placeholder` and `TreeView` use the page's default theme unless you set their `theme` property.

## Microsoft Graph Toolkit

The controls no longer depend on `@microsoft/mgt-react` and `@microsoft/mgt-spfx`, because the Microsoft Graph Toolkit is retired. Only `MyTeams` used them, and its properties have not changed.

- **The `mgt-spfx` solution package is no longer needed** in the tenant app catalog for this library. Before you remove it, check that no other solution uses it.
- **`MyTeams` no longer sets the toolkit's global provider.** If your code uses toolkit components and relied on `MyTeams` for this, add the toolkit packages to your own `package.json` and set the provider yourself.
- **`MyTeams` needs fewer permissions.** It uses `Presence.Read.All` for presence and `User.ReadBasic.All` for person cards. Both are optional. See [MyTeams permissions](../controls/MyTeams.md#msgraph-permissions-required).
- **`MyTeams` looks slightly different.** Members are shown with Fluent UI v8 avatars. With `enablePersonCardInteraction`, the SharePoint person card opens instead of the toolkit's card.

## Public type imports

Import the types used by the controls from this library instead of PnPjs:

| Previous import | Replacement |
| --- | --- |
| `ITermInfo`, `ITermSetInfo`, `ITermStoreInfo` from `@pnp/sp/taxonomy` | `@pnp/spfx-controls-react/lib/ModernTaxonomyPicker` |
| `IFileInfo` from `@pnp/sp/files` | `@pnp/spfx-controls-react/lib/Common` |
| `ISiteUserInfo`, `IFieldInfo`, `INavNodeInfo`, `IInstalledLanguageInfo`, `ChoiceFieldFormatType` | `@pnp/spfx-controls-react/lib/Common` |
| `IItem` in the `DynamicForm` callback | `IDynamicFormItemReference` from `@pnp/spfx-controls-react/lib/DynamicForm` |

These types only describe the data that SharePoint returns. The objects have no PnPjs methods.

### Taxonomy update callback

The action renderers of `ModernTaxonomyPicker`, `TaxonomyPanelContents` and `TaxonomyTree` now share one callback type, `TaxonomyTreeUpdateCallback`. Its arguments are `(newTerms, parents, updatedTerms, deletedTerms)`.

If you use `TaxonomyPanelContents` directly, check your code. Its v3 type declaration left out the `parents` argument, so the second argument is not the updated terms and the third is not the deleted terms. See [custom actions](../controls/ModernTaxonomyPicker.md#custom-actions-without-pnpjs) for an example.

## DynamicForm submission

In v3, `onSubmitted` could receive a PnPjs item. In v4, it receives a plain reference to the saved item, and `returnListItemInstanceOnSubmit` is renamed to `returnListItemReferenceOnSubmit`.

```tsx
// Before
<DynamicForm
  context={context}
  listId={listId}
  returnListItemInstanceOnSubmit={true}
  onSubmitted={async (data, item) => console.log(await item.get())}
/>
```

```tsx
// After
import { DynamicForm, IDynamicFormItemReference } from "@pnp/spfx-controls-react/lib/DynamicForm";

<DynamicForm
  context={context}
  listId={listId}
  returnListItemReferenceOnSubmit={true}
  onSubmitted={(data, reference?: IDynamicFormItemReference) => {
    console.log("Saved item", data);
    console.log(reference?.webAbsoluteUrl, reference?.listId, reference?.listItemId, reference?.etag);
  }}
/>
```

The property still defaults to `true`; `false` omits the second argument. The reference has no `.get()`, `.update()` or other methods. If you need them, create your own PnPjs item from the reference. The same callback applies to items, uploaded documents, folders and document sets.

### Handling errors

If `onSubmitError` receives a `DynamicFormSaveError`, **something was already saved before the error happened**. Do not submit a create operation again, because that can create a duplicate. Other errors mean that the form got no confirmation that anything was saved.

```tsx
import { DynamicForm, DynamicFormSaveError } from "@pnp/spfx-controls-react/lib/DynamicForm";

<DynamicForm
  context={context}
  listId={listId}
  onSubmitError={(data, error) => {
    if (error instanceof DynamicFormSaveError) {
      console.warn(`Saved, but the ${error.failedPhase} step failed`, error.itemReference);
    } else {
      console.error("The form was not saved", error);
    }
  }}
/>
```

`DynamicFormSaveError` has these properties:

| Property | Meaning |
| --- | --- |
| `partialCommit` | `true` if the save is incomplete, for example because the file was created but its metadata was not updated |
| `failedPhase` | The step that failed: `identify`, `upload`, `metadata`, `read` or `callback`. `callback` means that your `onSubmitted` handler threw an error or rejected |
| `itemReference` | The saved item. `listItemId` is missing if the item could not be identified |
| `originalError` | The error that caused the failure |

### Other behavior changes

- Repeated clicks can't start a second save. The form can be submitted again after a submission is canceled or fails.
- Changing the web, list or item clears the previous values and cancels pending work. Submission stays blocked until the new form is loaded.

Field overrides, validation, custom formatting, attachments, file selection and both values of `useModernTaxonomyPicker` are still supported.

## Request behavior and support

These rules apply to the requests that used PnPjs in v3. Other requests in the library have not changed.

- A request is sent up to seven times, including the first attempt. The delay follows the `Retry-After` header, or grows exponentially from 100 ms if there is none.
- Throttled requests are retried. Reads and other operations that are safe to repeat are also retried after a 503 or 504 response. Creates, conditional updates and the last step of an upload are not repeated when the outcome is unknown.
- Permission, validation and ETag conflict errors are reported without repeated retries, except for up to three quick retries when the metadata of a folder or document set is updated.
- In batches, only failed entries that are safe to repeat are retried.
- Request digests are kept in memory only. List item entity type names are cached in local storage for five days.

The retry and cache settings can't be configured.

## Taxonomy endpoints

`ModernTaxonomyPicker` uses the SharePoint `/_api/v2.1/termstore` endpoints and `TaxonomyPicker` uses `ProcessQuery`, as in v3. The pickers themselves need no Microsoft Graph permissions. The documented Microsoft Graph API does not provide everything the pickers need, so they do not use it.

Some of these endpoints are not documented and Microsoft can change them. If a picker fails, [report an issue](https://github.com/pnp/sp-dev-fx-controls-react/issues) with the HTTP status, the correlation ID and the operation that failed. Do not include tokens, request digests or personal data.

## Need help?

If something in this guide is missing or wrong, [create an issue](https://github.com/pnp/sp-dev-fx-controls-react/issues).

Do you have a fork or an open pull request based on the v3 code? See [moving v3 changes to the new layout](./contributing.md#moving-v3-changes-to-the-new-layout).

![](https://telemetry.sharepointpnp.com/sp-dev-fx-controls-react/wiki/controls/guides/MigrateToV4)
