# Contribution guidelines

We appreciate that you're interested in helping with moving the project forward. Before you submit your first PR, please read the following guide. We'd hate to see you work on something that someone else is already working on, something that we agreed not to do or something that doesn't match the project.

Sharing is caring!

## Set up your development environment

Follow the [contributor setup guide](./rush.md). It explains the monorepo layout and provides the commands to install dependencies, build, test, and run the test application with Rush and Heft.

## Branches and releases

| Branch | Purpose | What happens on a push |
| --- | --- | --- |
| `dev` | Active development. **Create your branch from `dev` and target `dev` in your PR** | A [beta version](../beta.md) is published to npm with the `next` tag |
| `master` | The released version. Maintainers update it when they prepare a release | This documentation site is updated |

A new version is published to npm when a maintainer publishes a GitHub release.

## You have an idea for a new component

Awesome! Good ideas are invaluable for every product. Before you start hacking away, please check if there is no similar idea already listed in the [issue list](https://github.com/pnp/sp-dev-fx-controls-react/issues). If not, please create a new issue describing your idea. Once we agree on the feature scope and architecture, the feature will be ready for building. Don't hesitate to mention in the issue if you'd like to build the feature yourself.

When you build a new control, add all of these. The paths of the first four items are relative to `libraries/spfx-controls-react`:

| What | Where |
| --- | --- |
| The control | `src/controls/<controlName>`, with an `index.ts` that exports the control and its public types |
| The entry point, so that it can be imported from `@pnp/spfx-controls-react/lib/<ControlName>` | `src/<ControlName>.ts` and an `export` line in `src/index.ts` |
| Localized strings | `src/loc/mystrings.d.ts` and the locale files in `src/loc`. If you can't translate a string, use the English text |
| Tests | `tests/controls/<controlName>`, or `*.test.tsx` next to the control |
| A demo in the _Controls Test_ web part | `apps/controls-tests/src/webparts/controlsTest`: add the control to `ValidControls` in `IControlsTestWebPartProps.ts` and render it in `components/ControlsTest.tsx` |
| A documentation page | `common/docs/documentation/docs/controls/<ControlName>.md`, with images in `common/docs/documentation/docs/assets` |
| Links to the page | The `nav` section of `common/docs/documentation/mkdocs.yml` and the list of controls in `common/docs/documentation/docs/index.md` |
| A Rush change file | See [before submitting](./rush.md#before-submitting) |

## You have a suggestion for improving an existing component

Nothing is perfect. If you have an idea how to improve an existing control, let us know by submitting an issue in the [issue list](https://github.com/pnp/sp-dev-fx-controls-react/issues). Some things are done for a reason, but some are not. Let's discuss what you think and see how the project could be improved for everyone.

If you add, rename or remove a property, update the control's documentation page in the same PR.

## You've found a bug

Bugs happen. When you find a bug, please have a look at the [issue list](https://github.com/pnp/sp-dev-fx-controls-react/issues) if a similar bug has already been logged. If not, let us know what doesn't work and how we can reproduce it. If we can't reproduce your bug, we will ask you for clarification, which will only make it longer to fix it.

## Fixing typos and documentation

Typos are embarrassing! Most PR's that fix typos will be accepted immediately. In order to make it easier to review the PR, please narrow the focus instead of sending a huge PR of fixes.

The documentation is in `common/docs/documentation/docs`. For a small fix, use the edit link at the top of the page: it opens the file on GitHub. For larger changes, [preview the documentation](./rush.md#preview-documentation) locally. PRs that change only the documentation don't need a Rush change file.

Don't edit `about/release-notes.md` or `CHANGELOG.md`. They are generated from `libraries/spfx-controls-react/CHANGELOG.json`.

## Tips

Before contributing:

- ensure that the **dev** branch on your fork is in sync with the original **sp-dev-fx-controls-react** repository

```bash
# assuming you are in the folder of your locally cloned fork....
git checkout dev

# assuming you have a remote named `upstream` pointing to the official **sp-dev-fx-controls-react** repo
git fetch upstream

# update your local dev to be a mirror of what's in the main repo
git pull --rebase upstream dev

# restore the dependencies, because they may have changed
node common/scripts/install-run-rush.js install
```

- create a feature branch for your change. If you'll get stuck on an issue or merging your PR will take a while, this will allow you to have a clean dev branch that you can use for contributing other changes

```bash
git checkout -b my-contribution
```

When you're done, follow [Submitting a PR](./submitting-pr.md).

## Moving v3 changes to the new layout

In v4 the repository became a Rush monorepo, so most files moved. If your fork or branch is based on the v3 code, use this table to find the new location or command:

| v3 | v4 |
| --- | --- |
| `src/controls`, `src/services`, `src/common`, `src/hooks`, `src/loc` | The same folders in `libraries/spfx-controls-react/src` |
| `src/webparts`, `src/extensions` | The same folders in `apps/controls-tests/src` |
| `tests` | `libraries/spfx-controls-react/tests` |
| `docs/documentation` | `common/docs/documentation` |
| `package.json` | `libraries/spfx-controls-react/package.json` or `apps/controls-tests/package.json` |
| `package-lock.json` | `common/config/rush/pnpm-lock.yaml` |
| `npm install` | `node common/scripts/install-run-rush.js install` |
| `npm install <package>` | [`rush add`](./rush.md#add-or-update-dependencies) in the project folder |
| `npm run build` | `node common/scripts/install-run-rush.js build` |
| `npm run serve` | `npm run start` in `apps/controls-tests`, after a build |

To update your branch:

1. Rebase it on the latest `dev`. Git detects many of the moved files, but not all. Check that no files are left in the old `src` and `docs` folders.
2. Delete the old root `node_modules` folder. Don't bring back the root `package.json` or `package-lock.json`.
3. Replace PnPjs, `@uifabric` and Microsoft Graph Toolkit imports. See the [rules and guidelines](./rush.md#rules-and-guidelines) and the [migration guide](./migrate-to-v4.md#dependencies).
4. Run the [checks before submitting](./rush.md#before-submitting).

## DO's & DON'Ts

- **DO** follow the same project and test structure as the existing project.
- **DO** include tests when adding new functionality and features. When fixing bugs, start with adding a test that highlights how the current behavior is broken.
- **DO** include a Rush change file when you change the library.
- **DO** keep discussions focused. When a new or related topic comes up it's often better to create new issue than to side track the conversation.
- **DO NOT** submit PR's for coding style changes.
- **DO NOT** surprise us with big PR's. Instead file an issue & start a discussion so we can agree on a direction before you invest a large amount of time.
- **DO NOT** commit code you didn't write.
- **DO NOT** submit PR's that refactor existing code without a discussion first.
- **DO NOT** install packages with npm, pnpm or yarn directly. Use Rush instead. See [add or update dependencies](./rush.md#add-or-update-dependencies).

![](https://telemetry.sharepointpnp.com/sp-dev-fx-controls-react/wiki/controls/guides/Contributing)
