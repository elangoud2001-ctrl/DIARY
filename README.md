# Dear Diary

This is a Next.js application that runs entirely in your browser. All data is saved to your browser's local storage, so it works completely offline.

## Running the app locally

This is a static application and doesn't require a web server. You can run it by following these steps:

1.  **Install dependencies:**
    Open a terminal in the project's root directory and run the following command to install the necessary packages:
    ```bash
    npm install
    ```

2.  **Build the static app:**
    After the installation is complete, run this command to create a static version of your app. This will place all the necessary files in a new folder called `out`.
    ```bash
    npm run build
    ```

3.  **Open the app:**
    Navigate to the `out` folder that was just created. Inside, you will find an `index.html` file. Open this file with your web browser.

That's it! Your diary is now running locally from your file system.
