import fs from 'node:fs';
import {Config} from '@remotion/cli/config';

// Safe, fast local render settings for a normal PC (no overheating)
Config.setConcurrency(2);
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(90);
Config.setOverwriteOutput(true);
Config.setCodec('h264');
Config.setCrf(19);

// Use installed Google Chrome to avoid Windows `spawn UNKNOWN` with chrome-headless-shell.exe
const chromeCandidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
];
const foundBrowser = chromeCandidates.find((p) => fs.existsSync(p));
if (foundBrowser) {
  Config.setBrowserExecutable(foundBrowser);
}
