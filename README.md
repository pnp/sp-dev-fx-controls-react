# SharePoint Framework React Controls

[![npm version](https://img.shields.io/npm/v/@pnp/spfx-controls-react.svg)](https://www.npmjs.com/package/@pnp/spfx-controls-react)

This is an open source library that shares a set of reusable React controls that can be used in your SharePoint Framework solutions.

> If you are looking for web part property controls, please check the following repository for those - [https://github.com/pnp/sp-dev-fx-property-controls](https://github.com/pnp/sp-dev-fx-property-controls)

## Get Started

```bash
npm install @pnp/spfx-controls-react --save --save-exact
```

v4 requires SharePoint Framework 1.24.1 or later and React 18. For earlier SPFx versions, see [library versions](https://pnp.github.io/sp-dev-fx-controls-react/#library-versions).

- [Documentation](https://pnp.github.io/sp-dev-fx-controls-react/) - installation, configuration and all available controls
- [Migrating from v3 to v4](common/docs/documentation/docs/guides/migrate-to-v4.md)
- [Release notes](https://pnp.github.io/sp-dev-fx-controls-react/about/release-notes/)

## Have issues or questions?

Please use the following logic on submitting your questions or issues to the right location to ensure that they are noticed and addressed as soon as possible.

* You have a general question or challenge with SPFx - use the [sp-dev-docs repository issue list](https://github.com/sharepoint/sp-dev-docs/issues).
* You have an issue with specific controls in this package - use the [issue list in this repository](https://github.com/pnp/sp-dev-fx-controls-react/issues).

## Contributing

We'd love your help! If you have ideas for new features or feedback, let us know by creating an issue in the [issues list](https://github.com/pnp/sp-dev-fx-controls-react/issues). Before you submit a PR with your improvements, please review the [contribution guidelines](common/docs/documentation/docs/guides/contributing.md).

The repository is a [Rush](https://rushjs.io/) monorepo:

| Folder | Contents |
| --- | --- |
| `libraries/spfx-controls-react` | The published library |
| `apps/controls-tests` | An SPFx solution for trying the controls |
| `common/docs/documentation` | The documentation site |

With Node.js 22 (22.14.0 or later), run these commands from the repository root to install the dependencies and build both projects:

```bash
node common/scripts/install-run-rush.js install
node common/scripts/install-run-rush.js rebuild
```

New to Rush or monorepos? The [contributor setup guide](common/docs/documentation/docs/guides/rush.md) explains builds, tests, local SharePoint debugging, dependency management, and troubleshooting step by step. Create your branch from `dev` and target `dev` in your PR.

This project welcomes contributions and suggestions.  Most contributions require you to agree to a
Contributor License Agreement (CLA) declaring that you have the right to, and actually do, grant us
the rights to use your contribution. For details, visit https://cla.microsoft.com.

When you submit a pull request, a CLA-bot will automatically determine whether you need to provide
a CLA and decorate the PR appropriately (e.g., label, comment). Simply follow the instructions
provided by the bot. You will only need to do this once across all repos using our CLA.

## Code of Conduct

This project has adopted the [Microsoft Open Source Code of Conduct](https://opensource.microsoft.com/codeofconduct/).
For more information see the [Code of Conduct FAQ](https://opensource.microsoft.com/codeofconduct/faq/) or
contact [opencode@microsoft.com](mailto:opencode@microsoft.com) with any additional questions or comments.

## "Sharing is Caring"

## Disclaimer

**THIS CODE IS PROVIDED *AS IS* WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING ANY IMPLIED WARRANTIES OF FITNESS FOR A PARTICULAR PURPOSE, MERCHANTABILITY, OR NON-INFRINGEMENT.**
