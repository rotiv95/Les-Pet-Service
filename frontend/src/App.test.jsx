/* eslint-env jest */
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

test('a aplicação renderiza sem erros', () => {
  const div = document.createElement('div');
  const root = ReactDOM.createRoot(div);
  root.render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
  root.unmount();
});
