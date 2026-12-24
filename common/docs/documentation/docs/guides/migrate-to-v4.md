# Migrating to v4

This guide describes the PnPjs and Microsoft Graph Toolkit removal and the Fluent UI theme and utility package changes on the v4 development branch. It does not imply that v4 has been released or cover every change from earlier controls versions. The branch requires SPFx 1.24.1 or later (below 2.0.0), React 18 and the supported Node 22 development toolchain.

## Dependencies

The controls no longer require `@pnp/sp`, `@pnp/common` or `@pnp/odata`. Requests use SPFx HTTP clients. Do not install PnPjs solely for these controls. Applications that use PnPjs themselves may keep their own dependency at their chosen version.

All controls remain available, including DynamicForm, ModernTaxonomyPicker and classic TaxonomyPicker. `@pnp/telemetry-js` is separate from PnPjs and remains unchanged, including its opt-out mechanism.

The controls also no longer depend on `@fluentui/react-theme-provider`, `@uifabric/icons`, `@uifabric/react-hooks` or `@uifabric/utilities`. These packages only support React 17 and earlier. The controls use their Fluent UI v8 equivalents instead. If your code imports one of the removed packages without listing it in your own `package.json`, switch to the replacement:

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

Import the control's data contracts from the controls library instead of PnPjs:

| Previous import | Replacement |
| --- | --- |
| `ITermInfo`, `ITermSetInfo`, `ITermStoreInfo` from `@pnp/sp/taxonomy` | `@pnp/spfx-controls-react/lib/ModernTaxonomyPicker` |
| `IFileInfo` from `@pnp/sp/files` | `@pnp/spfx-controls-react/lib/Common` |
| `ISiteUserInfo`, `IFieldInfo`, `INavNodeInfo`, `IInstalledLanguageInfo`, `ChoiceFieldFormatType` | `@pnp/spfx-controls-react/lib/Common` |
| DynamicForm callback's PnPjs `IItem` | `IDynamicFormItemReference` from `@pnp/spfx-controls-react/lib/DynamicForm` |

Taxonomy data retains the SharePoint response shape, including parent, children count and tagging metadata. These objects are data, not queryable SDK instances.

The library-owned `ISiteUserInfo` retains SharePoint's `IsShareByEmailGuestUser`
boolean, alongside `IsEmailAuthenticationGuestUser`; consumers can keep reading
both properties after updating the type import.

All three taxonomy action-renderer interfaces use `TaxonomyTreeUpdateCallback`:
`(newTerms, parents, updatedTerms, deletedTerms)`. Direct `TaxonomyPanelContents`
consumers must not interpret the second argument as updated terms or the third
as deleted terms; its earlier declaration omitted the parents argument.

## DynamicForm submission

Previously, the callback could receive a live PnPjs item:

```tsx
// Before migration
<DynamicForm
  context={context}
  listId={listId}
  returnListItemInstanceOnSubmit={true}
  onSubmitted={async (data, item) => console.log(await item.get())}
/>
```

Use the saved data directly:

```tsx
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

Rename `returnListItemInstanceOnSubmit` to `returnListItemReferenceOnSubmit`. It still defaults to `true`; `false` omits the second argument. The reference has no `.get()`, `.update()` or other SDK methods. Consumers that need them can construct their own SDK object from the reference.

The same callback contract applies to item creation/update, uploaded documents, folders and document sets. A follow-up read supplies saved data and the current ETag. If a resource has already been persisted but a later step fails, `onSubmitError` receives an error with `saveCommitted: true` and `itemReference`; do not automatically submit the create operation again.

For incomplete uploads or metadata updates, `partialCommit: true` and `failedPhase` (`identify`, `upload` or `metadata`) distinguish partial persistence from a fully saved item whose final `read` failed. The error reference includes the server-relative path when known; `listItemId` can be absent if identification itself failed. Successful callbacks are invoked once, and callback errors do not trigger a write retry.

If `onSubmitted` throws or its promise rejects after a successful save,
`onSubmitError` receives a `DynamicFormSaveError` with `saveCommitted: true`,
`partialCommit: false` and `failedPhase: "callback"`. Its `itemReference` retains
the saved item identity and ETag, even when `returnListItemReferenceOnSubmit` is
false, and `originalError` contains the callback failure. Do not retry the write
to recover from a consumer callback failure.

Both values of `useModernTaxonomyPicker` remain supported. Existing field overrides, validation, formatting, images, attachments, file selection and taxonomy fields are retained. File uploads retain the existing 10 MB chunk and overwrite defaults. Encoded folder paths remain supported and are decoded once; actual path case is preserved. Changing the web, list or item invalidates pending work so it cannot write to or update the replacement form.

Submission is locked before asynchronous validation, so repeated clicks cannot
start duplicate saves. Cancelled, rejected and failed submissions release that
lock. Each form load captures its own services, web and props; obsolete loads stop
between asynchronous phases instead of issuing requests against a replacement
target.

Changing targets also clears the previous field values, selected file, content
type, ETag, validation state and formatting. Submission stays blocked until the
replacement form has loaded successfully; a failed reload cannot submit old
values to the new target.

## Request behavior and support

The replacement transport applies to the migrated PnPjs request paths, not every pre-existing request made anywhere in the library:

- Up to seven application-level attempts, including the initial request. Missing/invalid `Retry-After` uses exponential delays starting at 100 ms; valid seconds or HTTP-date values are honored.
- Explicit throttling responses can be retried. Reads and known replay-safe operations also handle transient 503/504 responses. Creates, conditional updates and upload finalization are not blindly repeated after an uncertain response.
- Permission, validation and ETag conflict errors are surfaced rather than repeatedly retried. The existing folder/document-set metadata-update conflict policy permits up to three 100 ms retries, within the request's overall budget.
- Batch results are correlated by MIME `Content-ID`, not response position. Successful user resolutions retain the order of the requested distinct login names, and only eligible failed entries are retried. Missing, duplicate or unknown response IDs are reported rather than guessed. SharePoint changesets are not transactions.
- Digest acquisition has the same status-aware retry handling, with per-client/web in-memory caching and expiration. Credentials/digests are not stored persistently.
- List-item entity type names retain a five-day local-storage cache. This caches metadata, not list-item data. Blocked storage is reported and does not prevent the request.

SPFx handles browser credentials and its own authentication recovery. Seven attempts is an application retry limit, not a guarantee about every authentication-related wire request inside SPFx. Retry/cache settings are internal, not new public control props.

## Taxonomy endpoint caveat

ModernTaxonomyPicker continues using SharePoint `/_api/v2.1/termstore`, including `searchTerm`, `getLegacyChildren` and parent expansion. Classic TaxonomyPicker retains its existing ProcessQuery/internal-suggestions implementation.

These APIs are intentionally retained to preserve behavior that the documented Graph term model does not fully expose. Undocumented endpoints have no public compatibility guarantee. No Graph-only fallback fabricates tagging availability or silently removes functionality. Existing SharePoint-backed taxonomy reads introduce no new Graph consent requirement; consumer-provided Graph actions still require their own permissions.

Live behavior must be verified in a suitable SharePoint tenant; mocked tests alone cannot establish endpoint compatibility. When reporting a failure, include the HTTP status, request/correlation ID where available, and which operation failed. Do not publish digests, tokens, personal data or full sensitive request payloads.
