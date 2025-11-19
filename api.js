require('dotenv').config();

const FIGMA_TOKEN = process.env.FIGMA_TOKEN;
const TEAM_ID = process.env.TEAM_ID;

async function getRecentFiles() {
    const projectResponse = await fetch(
        `https://api.figma.com/v1/teams/${TEAM_ID}/projects`,
        {
            headers: { 'X-Figma-Token': FIGMA_TOKEN }
        }
    );
    const { projects } = await projectResponse.json();

    // Step 2: Get files from each project
    const allFiles = [];
    for (const project of projects) {
        const fileResponse = await fetch(
            `https://api.figma.com/v1/projects/${project.id}/files`,
            {
                headers: { 'X-Figma-Token': FIGMA_TOKEN }
            }
        );
        const { files } = await fileResponse.json();
        allFiles.push(...files);
    }

    // Step 3: Sort by last_modified and get the top 10
    const recentFiles = allFiles.sort((a, b) => new Date(b.last_modified) - new Date(a.last_modified)).slice(0, 10);

    return recentFiles;
}

// Run the api
getRecentFiles().then(files => {
    console.log('10 Most Recentlx Modified Files:');
    files.forEach((file, index) => {
        console.log(`${index + 1}. ${file.name} (${file.last_modified})`);
    });
});