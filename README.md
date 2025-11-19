# Figma REST API - Recently Modified Files

A Node.js script that fetches the 10 most recently modified files from your Figma team using the Figma REST API.

## Prerequisites

- Node.js installed on your machine
- A Figma account with access to a team
- A Figma Personal Access Token

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/iosif-gogolos/basic-figma-rest-api.git
cd basic-figma-rest-api
```

### 2. Install Dependencies

```bash
npm install
```

This will install the required `dotenv` package for environment variable management.

### 3. Get Your Figma Personal Access Token

1. Open Figma in your web browser
2. Click on your profile picture in the top-right corner
3. Go to **Settings** → **Account** → **Personal Access Tokens**
4. Click **Generate new token**
5. Give it a descriptive name (e.g., "REST API Script")
6. Copy the token immediately (you won't be able to see it again!)

### 4. Find Your Figma Team ID

1. Open Figma in your web browser (the Team ID cannot be found in the desktop app)
2. Click the Figma icon in the top-left corner and select **"Back to files"**
3. In the left-hand navigation panel, click on your team's name
4. Look at the URL in your browser's address bar
5. The Team ID is the long string of numbers after `/team/`
   
   Example: `https://www.figma.com/files/team/1015917362743720129/Your-Team-Name`
   
   Team ID: `1015917362743720129`

### 5. Create Your .env File

1. In the project root, create a file named `.env`
2. Add your credentials (without quotes):

```plaintext
FIGMA_TOKEN=figd_your_actual_token_here
TEAM_ID=your_actual_team_id_here
```

⚠️ **Important**: Never commit your `.env` file to GitHub! It's already included in `.gitignore`.

### 6. Run the Script

```bash
node api.js
```

## What the Script Does

1. Connects to the Figma REST API using your credentials
2. Fetches all projects from your team
3. Retrieves all files from each project
4. Sorts them by last modification date
5. Displays the 10 most recently modified files

## Example Output

```
10 Most Recently Modified Files:
1. Design System v2 (2025-11-19T10:30:45Z)
2. Mobile App Redesign (2025-11-18T15:22:10Z)
3. Landing Page (2025-11-17T09:15:33Z)
...
```

## Security Notes

- Your `.env` file contains sensitive credentials and should never be shared
- The `.env` file is listed in `.gitignore` to prevent accidental commits
- If you accidentally expose your token, immediately revoke it in Figma settings and generate a new one

## Troubleshooting

**Error: Missing credentials**
- Make sure your `.env` file exists and contains both `FIGMA_TOKEN` and `TEAM_ID`

**Error: Unauthorized**
- Verify your Figma token is correct and hasn't been revoked
- Make sure you have access to the specified team

**Error: No files found**
- Confirm your Team ID is correct
- Check that your team has projects with files

## API Rate Limits

Figma's API has rate limits. If you have many projects, the script may need to be modified to include delays between requests.

## Contributing

Feel free to open issues or submit pull requests for improvements!

## License

MIT