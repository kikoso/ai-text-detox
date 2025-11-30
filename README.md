# AI Text Detox

A simple Chrome extension that removes traces of AI on webpages. It replaces em-dashes, the word 'delve', and emoji bullet points with more standard alternatives.

## Features

This extension makes the following changes to the text on any webpage:

*   **Replaces Dashes:** All em-dashes (—) and en-dashes (–) are replaced with a standard hyphen (-).
*   **Replaces "delve":** The word "delve" is replaced with "dig", while preserving the original case. For example, "Delve" becomes "Dig".
*   **Replaces Emojis:** All Unicode emoji characters are replaced with a standard bullet point (•). This is useful for cleaning up lists that use emojis as bullet points.

## How to Install

To install this extension, follow these steps:

1.  **Download the files:** Clone or download this repository to your local machine.
2.  **Open Chrome Extensions:** Open the Google Chrome browser and navigate to `chrome://extensions`.
3.  **Enable Developer Mode:** In the top-right corner of the extensions page, turn on the "Developer mode" toggle switch.
4.  **Load the extension:** Click the "Load unpacked" button that appears. In the file selection dialog, choose the directory where you saved the extension files.
5.  The "Text Cleaner" extension should now be installed and active.

## License

This project is licensed under the terms of the Apache 2.0 License.
