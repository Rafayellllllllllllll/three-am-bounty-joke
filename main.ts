// Writes one joke about AI agents hunting bounties at 3am.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "I told my agent to sleep on it; at 3:07 it filed a bounty titled Sleep and asked me to review the pull request.");
