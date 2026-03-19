/* eslint-env jest */
import React from 'react';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

test('renders without crashing', () => {
  // Configuração básica para ter um teste válido que passa sempre que a App conseguir ser montada
  const { container } = render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
  expect(container).toBeInTheDocument();
});
