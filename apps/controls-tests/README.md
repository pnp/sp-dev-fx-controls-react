# Controls test application

This SPFx solution is used to try the controls from `libraries/spfx-controls-react` in SharePoint and Microsoft Teams. It is not published. The controls come from the local library through the `workspace:*` dependency, not from npm.

![SPFx version](https://img.shields.io/badge/SPFx-1.24.1-green.svg)

## What it contains

| Component | Folder |
| --- | --- |
| _Controls Test_ web part. Select the controls to show in its property pane | `src/webparts/controlsTest` |
| Application customizer | `src/extensions/testApp` |
| Form customizer | `src/extensions/testForm` |
| Field customizer for the field controls | `src/extensions/ootbFields` |

## Run it

You need Node.js 22 (22.14.0 or later) and a SharePoint Online development site.

1. From the repository root, install the dependencies and build both projects:

    ```bash
    node common/scripts/install-run-rush.js install
    node common/scripts/install-run-rush.js rebuild
    ```

2. Follow [Run the test application in SharePoint](../../common/docs/documentation/docs/guides/rush.md#run-the-test-application-in-sharepoint) to trust the development certificate and configure your page.
3. In `apps/controls-tests`, run `npm run start`.

See [Minimal Path to Awesome](../../common/docs/documentation/docs/guides/mpa.md#run-the-project-locally) for the debug URLs of the customizers.

## Disclaimer

**THIS CODE IS PROVIDED _AS IS_ WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING ANY IMPLIED WARRANTIES OF FITNESS FOR A PARTICULAR PURPOSE, MERCHANTABILITY, OR NON-INFRINGEMENT.**
