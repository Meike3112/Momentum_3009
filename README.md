# Focus Momentum

- **Purpose:** A calm Chrome new-tab dashboard for setting one daily focus, managing a short task list, and choosing a personal image background. It replaces the browser's new tab page and requires no account or external service.

- **Data collection:** The solution collects no information automatically. Data comes directly from user-entered focus text, task names and completion states, and an optional HTTPS background image URL. The extension validates that URL protocol and stores only the URL. Loading a custom background makes a direct request to the URL host, which may receive standard network request data such as the user's IP address.

- **Data persistence:** `chrome.storage.local` stores the saved focus, task list, and background URL in the user's Chrome profile. This keeps the dashboard available after refreshing or reopening new tabs while keeping personal data on the local device. No database or remote storage is used.

- **User interaction:** Open a new Chrome tab to view the dashboard. Enter and save a main focus, edit it later, add or delete tasks, and mark tasks complete using the displayed controls. Paste an HTTPS image URL in the top-right field and choose **Apply background**, or restore the default background by applying an empty field.

  ### Screenshots of the main interactions

  **1. Start view**

  ![Empty Focus Momentum dashboard](assets/01-dashboard.png)

  After opening a new tab, enter the one thing you want to focus on today in the input field.

  **2. Save or edit the daily focus**

  ![Saved daily focus](assets/02-focus-saved.png)

  Click **Save focus**. The input field disappears and your daily focus is displayed. Use **Edit focus** to change it later.

  **3. Add, complete, or delete tasks**

  ![Task list with one completed task](assets/03-tasks-managed.png)

  Enter a task and click **Add task**. Check the box when a task is complete. Completed tasks are displayed with a line through them. Use **Delete** to remove a task.

  **4. Change or reset the background**

  ![Applied custom background](assets/04-background-applied.png)

  Paste an HTTPS image address into the upper-right field and click **Apply background**. Leave the field empty and click again to restore the default background.

- **Setup:** No package manager or build step is required.
  1. Open Chrome and visit `chrome://extensions`.
  2. Enable **Developer mode**.
  3. Choose **Load unpacked**.
  4. Select the `Momentum_3009` project folder containing `manifest.json`.
  5. Open a new tab to use Focus Momentum.

  Dependencies: a Chromium-based browser with support for Manifest V3 and `chrome.storage.local`. Configuration: none. The project uses plain HTML, CSS, and vanilla JavaScript.

- **Learning:** This was my first project in VS Code, and I created it with the help of the integrated AI. Since I had no prior programming experience, I went through a strong and continuous learning curve. I learned how to organize a project, understand the roles of different files, test an implementation in Chrome, and communicate technical problems and desired changes clearly.

  A key challenge was learning how to turn an idea into a working Chrome extension step by step. I initially implemented only the core focus and task functions. I then extended the project with a custom background feature, which required me to add a new input, validate the entered URL, update the page layout and storage logic, and make sure the new behavior worked together with the existing focus and tasks.

  I solved this challenge through an iterative process with the VS Code AI: first defining the desired behavior, then testing the extension in Chrome, checking the visual result and identifying issues. When something did not work as expected, I described the problem in follow-up prompts and asked the AI to adjust the implementation. This helped me understand that building a project is not a single step, but a repeated process of describing requirements, reviewing the result and refining it.

- **Limitations and assistance:** The focus and tasks are not separated into a daily reset and are retained until edited or deleted. There is no account synchronization, recurring tasks, reminders, analytics, data export, or image upload. A user-provided background URL may become unavailable or fail to load, and the extension does not verify that an URL points to an image. VS Code Copilot was used as an AI coding and documentation aid. No third-party code or tutorials were used.
