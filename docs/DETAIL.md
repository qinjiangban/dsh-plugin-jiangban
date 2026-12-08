# Jiangban DSH Plugin

This bundle changes where the account actions live in the DSH Web and Desktop settings UI.

## What it changes

- The sidebar account button is the account entry itself. Clicking it opens Settings directly; the account menu with Settings, Feedback, and Sign out no longer opens.
- **Feedback** appears in **General settings**, directly below the current version row.
- **Sign out** appears in the **account and balance** settings page, below the balance card. It confirms before signing out and keeps the running-task warning.

## Behavior

The button still shows the account avatar and display name when signed in, and the compact "More" row when signed out. Opening Settings from it starts the same Settings dialog as the keyboard shortcut and returns focus on close.

Feedback opens the same Feishu questionnaire as before, with the account id, build version, and reported device information. Sign-out asks the Host whether a running task uses the account token, then presents the matching confirmation. Signing out removes local credentials; it does not delete projects or files.

## Limits

The built-in account menu also hosted account notifications. This bundle replaces that menu with the direct Settings entry, so those notification rows are not shown. Sign-in still starts from the first-run welcome flow and the Models settings sign-in step.
