# Jiangban DSH Plugin

A DSH (DeepSeek Harness) client plugin that opens Settings directly from the sidebar account button, moves Feedback under the version row in General settings, and adds Sign out below the balance card on the account page.

[中文](README.md)

## What it does

- **Account button opens Settings**: clicking the bottom-left account/avatar button opens the Settings dialog; the old account menu no longer opens. The avatar, display name, collapsed state, and sign-in state are preserved.
- **Feedback in General settings**: a Feedback row appears below the current version. It opens the same Feishu questionnaire with the account UID, DSH version, and device information.
- **Sign out on the account page**: a Sign out button appears below the balance card. It asks the Host whether running tasks use the account token, then shows the matching confirmation.
- **Native account page retained**: profile, balances, usage, and top-up remain the built-in account page; the plugin only replaces the launcher, adds the Feedback row, and inserts the Sign out control.

## Compatibility

Tested on **DSH Web and Desktop 0.2.2-rc.5**. It relies on the public slots of the built-in `ui-settings`, `ui-settings-general`, and `ui-settings-account` client plugins. There is no build step and no extra npm dependency.

## Install

From the DSH Plugins page, choose **Add plugin**, select the `dsh-plugin-jiangban` directory, then enable **Jiangban DSH Plugin** under installed plugins.

Or from a shell:

```powershell
dsh plugin --profile desktop add "C:\path\to\dsh-plugin-jiangban"
```

If the current window does not pick up the new client bundle automatically, reopen DSH once and make sure the plugin is enabled.

## Limitations

- The old account menu also hosted account notifications; those notification rows are not rendered by this plugin.
- The old menu's Sign in item is gone with the menu. Sign-in remains available from the first-run welcome flow and the Models settings sign-in step.
- This is a client UI plugin; it does not change server data, account permissions, or balances.
- Only the version above was verified; DSH slot APIs are still evolving.

## Development

```powershell
npm run check
```

`npm run check` only runs `node --check` on the two entry files. There is no bundle artifact; after editing `client.js`, reinstall the directory or let DSH client HMR reload it.

## License

[MIT](LICENSE)
