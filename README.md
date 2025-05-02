# Project Setup

## Prerequisites

- Node.js version **20 or above**\
  👉 [Download Node.js v22](https://nodejs.org/en/download)

## Getting Started

### 1. Authenticate with ServiceNow and Setup ServiceNow project

Install the ServiceNow SDK globally using npm:

```bash
npm install -g @servicenow/sdk
```

To authenticate with your ServiceNow instance using basic authentication:
```bash
npx @servicenow/sdk auth --add https://dev190429.service-now.com/ --type basic --alias devuser
```

Once your authentication alias is set up, initialize your project using:​
```bash
npx @servicenow/sdk init --alias devuser
```
This command will prompt you to select the application scope and configure your local project directory.​


### 2. Install Dependencies

You can either:

- **Double-click** the `start-server` file in the project root (Recommended)\
  OR
- Manually run:

```bash
npm install
```

### 3. Setup Environment Variables

Create a `.env` file in the root folder and add the following variables:

```bash
OPENAI_API_KEY=your_openai_api_key
FLUENT_TARGET_DIR=your_project_folder_path
AUTH_ALIAS=devuser
```

> You will also be prompted for environment variables when using the `start-server` script — you can simply press Enter to skip if they're already set.

### 4. Start the Development Server

If you used the `start-server` file, it will automatically:

- Check your Node.js version
- Install dependencies
- Start the server with:

```bash
npm run dev
```

Otherwise, you can manually start the server:

```bash
npm run dev
```

---

## Notes

- The project uses **Vercel AI SDK** for AI interactions.
- Code generation is handled via AI tools with automatic error checking and correction.
- Editor uses **Monaco Editor** with a custom file system for file navigation and management.

---

> For any issues or setup problems, feel free to reach out!

