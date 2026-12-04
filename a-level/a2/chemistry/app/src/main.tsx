import React from 'react';
import ReactDOM from 'react-dom/client';
import 'katex/dist/katex.min.css';
import '@sohumsuthar/liquid-glass/css/liquid-glass-core.css';
import '@sohumsuthar/liquid-glass/css/liquid-glass-effects.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/exam-paper.css';
import './styles/labs.css';
import { App } from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
