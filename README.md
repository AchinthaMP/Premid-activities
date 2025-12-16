<div align="center">
  <img src="https://avatars3.githubusercontent.com/u/46326568?s=400&v=4" width="120" />
  <h1>Custom PreMiD Activities</h1>
  <p>Extended Discord Rich Presence for More Websites</p>
</div>

---

## 📌 Overview

This repository contains **custom and extended PreMiD Activities** used to display Discord Rich Presence for various websites.

Alongside Activities inspired by the official PreMiD Store, this project also includes **additional websites that are not available in the PreMiD Store**, created for personal use, testing, and extended website support.

These Activities enhance your Discord status by showing:
- The website you are currently using
- The page or content you are viewing
- Time spent on the website (when supported)

---

## ✨ Features

- ✅ Custom PreMiD Activities
- ✅ Support for websites **not available in the PreMiD Store**
- ✅ Modified and experimental presence logic
- ✅ Live development with automatic reload
- ✅ Fully compatible with the PreMiD browser extension

---

## ⚠️ Important Notes

- This repository is **not an official PreMiD repository**
- Some Activities may be experimental or intended for personal use
- Activities in this repository are **not guaranteed** to be accepted into the official PreMiD Store

---

## 🧰 Requirements

Make sure you have the following installed:

- **Node.js v20 or higher**
- **npm**
- **PreMiD Browser Extension**  
  https://premid.app/downloads
---

## Getting Started

Want to create your own Activity or modify an existing one? Great! Follow these simple steps:

1. **Set up your development environment**
   - Install [Node.js](https://nodejs.org/) (version 20 or higher)
   - Clone this repository: `git clone https://github.com/PreMiD/Activities.git`
   - Navigate to the project directory: `cd Activities`
   - Install dependencies: `npm install`

2. **Learn the basics**
   - Read our [documentation](https://docs.premid.app/) to understand how Activities work
   - Browse through existing Activities to see examples and best practices

3. **Start creating/editing**
   - Use our CLI tool as described below to create and develop your Activity

## CLI Commands

The repository includes a command-line tool (`pmd`) to help you create and develop Activities easily.

### Creating a New Activity

To create a new Activity with all the necessary files and structure:

```bash
npx pmd new my-activity-name
```

This will guide you through a setup process, asking for basic information to generate the Activity structure.

### Developing an Activity

Once you've created an Activity, you can develop it with live-reload functionality:

```bash
npx pmd dev my-activity-name
```

This command will:

- Start a development server
- Watch for changes in your Activity files
- Automatically rebuild when you make changes
- Validate your Activity against PreMiD standards

Useful options:

- `--validate`: Run additional validation checks for metadata, images, etc.

## Testing Your Activity

To test your Activity:

1. Install the [PreMiD Extension](https://premid.app/downloads) in your browser
2. **Enable "Activity Developer Mode"** in the extension settings:
   - Click on the PreMiD extension icon in your browser
   - Go to settings (⚙️)
   - Enable "Activity Developer Mode"
3. Run the development command:
   ```bash
   npx pmd dev my-activity-name
   ```
4. The `pmd` tool will automatically send your Activity to the extension while in development mode
5. Navigate to the website your Activity supports to see it in action
6. Changes you make will be automatically picked up and sent to the extension

This development workflow allows you to see your changes in real-time without having to manually load the Activity each time you make a change.

## Submitting Your Activity

When your Activity is ready:

1. Make sure it passes all validation checks
2. Create a Pull Request to this repository
3. Wait for a review from our maintainers

## Committing

This repository strictly enforces the use of commitlint. For more information read the [Commit Convention guide](./.github/COMMIT_CONVENTION.md)
