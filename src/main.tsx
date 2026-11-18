import {createRoot, hydrateRoot} from 'react-dom/client'
import {Root} from './Root.tsx'

import './index.css'
import 'react-photo-view/dist/react-photo-view.css';

const container = document.getElementById('root')!;

// `npm run build` prerenders the page into #root (scripts/prerender.mjs); the dev server serves it empty.
if (container.hasChildNodes()) {
  hydrateRoot(container, <Root/>);
} else {
  createRoot(container).render(<Root/>);
}
