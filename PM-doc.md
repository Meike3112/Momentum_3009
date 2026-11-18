# Focus Momentum

## Product Idea

Focus Momentum replaces the browser's new tab with a quiet daily dashboard. It helps a person choose one meaningful priority, keep a short task list, and set a background that makes the page feel their own. All personal data stays in Chrome local storage.

## Target User

Students and young professionals who open new tabs throughout the day and want a lightweight reminder of what matters, without an account, external service, or complicated planning workflow.

## Core Features

1. **Daily focus:** Save one priority, see it prominently on the dashboard, and edit or replace it later.
2. **To-do list:** Add tasks, mark them complete, and delete them. Completed tasks are visually distinct.
3. **Custom background:** Apply an HTTP(S) image URL or restore the calm default background. A dark overlay maintains text contrast over photos.

## User Stories

- As a student or young professional, I want to write down my main focus so that I can start the day with a clear priority.
- As a user, I want to edit my focus so that the dashboard reflects a change in plans.
- As a user, I want to add, complete, and delete daily tasks so that I can keep a short, useful list.
- As a user, I want my focus and tasks to remain after reopening or refreshing a tab so that I do not have to re-enter them.
- As a user, I want to choose an image background and keep it after reopening a tab so that the dashboard feels personal.
- As a user, I want dashboard text to remain readable over my image so that I can still use the page comfortably.

## Acceptance Criteria

- Opening a new Chrome tab displays the Focus Momentum dashboard.
- The user can enter and save a daily focus; it is prominent, editable, and persists after refreshing.
- The user can add, complete, and delete tasks; completion has a distinct visual style and the list persists after refreshing.
- The user can apply an HTTP(S) image URL as the background; it persists after refreshing and text remains readable.
- All three features work without external services, login, or a database.
- The extension can be installed locally in Chrome as an unpacked extension.
- The dashboard remains usable at narrow mobile-sized and desktop viewport widths.

## V1 Scope

V1 includes only the daily focus, short task list, and custom background. Data is stored locally with `chrome.storage.local`. The extension uses Manifest V3, a new-tab override, HTML, CSS, and vanilla JavaScript. There are no accounts, synchronization, reminders, recurring tasks, integrations, analytics, or remote APIs. Custom backgrounds are supplied by URL; the extension does not upload or host images.

## Definition of Done

- The required `manifest.json`, `newtab.html`, `style.css`, `script.js`, and `PM-doc.md` files are present.
- The manifest is valid and declares the new-tab override and storage permission.
- Focus, tasks, and the custom background load from and save to `chrome.storage.local`.
- Focus editing, task completion and deletion, background validation, and default-background restoration work.
- The interface is responsive, keyboard accessible, and keeps text legible over a custom background.
- The extension has been loaded in Chrome using **Load unpacked** and the acceptance criteria have been checked.