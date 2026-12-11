import fs from 'fs';
import {Config} from '@remotion/cli/config';

// Pakai Chrome/Chromium yang sudah terpasang (Headless Shell unduhan Remotion sering gagal di Windows).
const candidates = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  `${process.env.LOCALAPPDATA ?? ''}\\Google\\Chrome\\Application\\chrome.exe`,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean) as string[];

const found = candidates.find((p) => fs.existsSync(p));
if (found) Config.setBrowserExecutable(found);

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
