const fs = require('fs/promises');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SKILL_SOURCE = path.join(ROOT, 'source', 'skills', 'cli-design');
const COMMANDS_SOURCE = path.join(ROOT, 'source', 'commands');

const PROVIDERS = {
  claude: 'Claude',
  cursor: 'the AI',
  gemini: 'Gemini',
  codex: 'the model',
};

async function copyDirectoryWithReplacement(sourceDir, targetDir, modelName) {
  await fs.mkdir(targetDir, { recursive: true });
  const entries = await fs.readdir(sourceDir, { withFileTypes: true });

  for (const entry of entries) {
    const sourcePath = path.join(sourceDir, entry.name);
    const targetPath = path.join(targetDir, entry.name);

    if (entry.isDirectory()) {
      await copyDirectoryWithReplacement(sourcePath, targetPath, modelName);
      continue;
    }

    const contents = await fs.readFile(sourcePath, 'utf8');
    const rendered = contents.replace(/\{\{model\}\}/g, modelName);
    await fs.writeFile(targetPath, rendered, 'utf8');
  }
}

async function copyCommands(targetDir, modelName) {
  const entries = await fs.readdir(COMMANDS_SOURCE, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) {
      continue;
    }

    const sourcePath = path.join(COMMANDS_SOURCE, entry.name);
    const targetPath = path.join(targetDir, entry.name);
    const contents = await fs.readFile(sourcePath, 'utf8');
    const rendered = contents.replace(/\{\{model\}\}/g, modelName);
    await fs.writeFile(targetPath, rendered, 'utf8');
  }
}

async function buildProvider(provider, modelName) {
  const providerDir = path.join(ROOT, `.${provider}`, 'skills', 'cli-design');
  await fs.rm(providerDir, { recursive: true, force: true });
  await copyDirectoryWithReplacement(SKILL_SOURCE, providerDir, modelName);
  await copyCommands(providerDir, modelName);
}

async function main() {
  const providers = Object.entries(PROVIDERS);

  for (const [provider, modelName] of providers) {
    await buildProvider(provider, modelName);
  }

  console.log(`Built for ${providers.length} providers: ${providers.map(([provider]) => provider).join(', ')}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
