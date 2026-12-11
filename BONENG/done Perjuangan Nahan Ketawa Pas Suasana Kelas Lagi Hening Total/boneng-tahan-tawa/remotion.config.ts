import {Config} from '@remotion/cli/config';
import * as fs from 'fs';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);

// Pakai Google Chrome yang sudah terpasang (hindari unduhan Chrome Headless Shell yang sering gagal di Windows).
// Bisa diganti lewat variabel lingkungan CHROME_PATH.
const candidates = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];
const chrome = candidates.find((p) => !!p && fs.existsSync(p));
if (chrome) {
  Config.setBrowserExecutable(chrome);
}
