import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {FrameProvider} from './shim-remotion';
import {BonengVideo} from '../src/BonengVideo';
import {RIG_FILES} from '../src/BonengRigCharacter';

declare global { interface Window { __setFrame: (n: number) => Promise<void>; __rigFiles: string[]; } }
const App = () => {
  const [f, setF] = useState(0);
  (window as any).__set = setF;
  return <div style={{width: 720, height: 1280, position: 'relative', overflow: 'hidden'}}><FrameProvider value={f}><BonengVideo /></FrameProvider></div>;
};
window.__rigFiles = RIG_FILES;
createRoot(document.getElementById('root')!).render(<App />);
window.__setFrame = (n: number) => new Promise((res) => { (window as any).__set(n); requestAnimationFrame(() => requestAnimationFrame(() => res())); });
