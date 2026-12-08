import React from 'react';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {__FrameProvider} from 'remotion';
import {BonengVideo} from '../src/BonengVideo';
const root = createRoot(document.getElementById('root')!);
(window as any).renderFrame = (f: number) => {
  flushSync(() => root.render(<__FrameProvider value={f}><div style={{position: 'relative', width: 1080, height: 1920, overflow: 'hidden', background: '#000'}}><BonengVideo /></div></__FrameProvider>));
};
(window as any).ready = true;
