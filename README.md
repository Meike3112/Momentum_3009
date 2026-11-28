# Focus Momentum

- **Purpose:** A calm Chrome new-tab dashboard for setting one daily focus, managing a short task list, and choosing a personal image background. It replaces the browser's new tab page and requires no account or external service.

- **Data collection:** The solution collects no information automatically. Data comes directly from user-entered focus text, task names and completion states, and an optional HTTPS background image URL. The extension validates that URL protocol and stores only the URL. Loading a custom background makes a direct request to the URL host, which may receive standard network request data such as the user's IP address.

- **Data persistence:** `chrome.storage.local` stores the saved focus, task list, and background URL in the user's Chrome profile. This keeps the dashboard available after refreshing or reopening new tabs while keeping personal data on the local device. No database or remote storage is used.

- **User interaction:** Open a new Chrome tab to view the dashboard. Enter and save a main focus, edit it later, add or delete tasks, and mark tasks complete using the displayed controls. Paste an HTTPS image URL in the top-right field and choose **Apply background**, or restore the default background by applying an empty field.

- **Setup:** No package manager or build step is required.
  1. Open Chrome and visit `chrome://extensions`.
  2. Enable **Developer mode**.
  3. Choose **Load unpacked**.
  4. Select the `Momentum_3009` project folder containing `manifest.json`.
  5. Open a new tab to use Focus Momentum.

  Dependencies: a Chromium-based browser with support for Manifest V3 and `chrome.storage.local`. Configuration: none. The project uses plain HTML, CSS, and vanilla JavaScript.

- **Learning:** I learned how to override Chrome's new-tab page with a Manifest V3 extension and persist interface state with `chrome.storage.local`. A challenge was keeping task and focus updates reliable without an external backend. I handled this by validating and filtering loaded data, disabling controls while initialization is in progress, saving updates through Chrome storage, and showing status messages for success or failure.

- **Limitations and assistance:** The focus and tasks are not separated into a daily reset and are retained until edited or deleted. There is no account synchronization, recurring tasks, reminders, analytics, data export, or image upload. A user-provided background URL may become unavailable or fail to load, and the extension does not verify that an URL points to an image. AI assistance was used as a development and documentation aid. No third-party code or tutorials were used.
