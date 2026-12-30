# Submitting a PR

We appreciate your initiative and would love to integrate your work with the rest of the project! Here is how you can help us do it as quickly as possible.

## Checklist

1. Your branch is based on the latest `dev` branch. See [sync your branch](#sync-your-branch).
2. `node common/scripts/install-run-rush.js rebuild` passes in the repository root. It builds, lints and tests both projects.
3. If you changed the library, your PR contains a Rush change file. See [before submitting](./rush.md#before-submitting) for the command.
4. If you changed the public API of a control, its page in `common/docs/documentation/docs/controls` is updated.
5. If you changed dependencies, your PR contains both `package.json` and `common/config/rush/pnpm-lock.yaml`.
6. If you changed how a control looks or behaves, you tried it in the [test application](./rush.md#run-the-test-application-in-sharepoint).

For PRs that change only the documentation, the first item is enough.

## Create the PR

- Submit PRs to the **dev** branch of the main repository. Don't target `master`; maintainers update it when they prepare a release.
- Let us know what's in the PR: is it a new control, bug fix or a minor update in the docs? The clearer the information you provide, the quicker your PR can be verified and merged
- Ideally 1 PR = 1 commit - this makes it easier to keep the log clear for everyone and track what's changed. If you're new to working with git, we'll squash your commits for you when merging your changes into the main repo
- Don't worry about changing the version or adding yourself to the list of contributors. We'll do that for you.

After your PR is merged, you can try your change in the next [beta version](../beta.md).

## Sync your branch

If your branch isn't up-to-date, there is a risk of merge conflicts or other issues that will complicate merging your changes into the main repository. See [GitHub Docs: Syncing a fork](https://docs.github.com/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork), or use these commands:

```bash
# assuming you are in the folder of your locally cloned fork....
git checkout dev

# assuming you have a remote named `upstream` pointing to the official **sp-dev-fx-controls-react** repo
git fetch upstream

# update your local dev branch to be a mirror of what's in the main repo
git pull --rebase upstream dev

# switch to your branch where you are working, say "issue-xyz"
git checkout issue-xyz

# update your branch to update its fork point to the current tip of dev & put your changes on top of it
git rebase dev

# restore the dependencies, because they may have changed
node common/scripts/install-run-rush.js install
```

If your branch is based on the v3 code, see [moving v3 changes to the new layout](./contributing.md#moving-v3-changes-to-the-new-layout).

![](https://telemetry.sharepointpnp.com/sp-dev-fx-controls-react/wiki/controls/guides/SubmittingPR)
