// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CryptoMintKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CryptoMintKit/i);
    expect(titleElement).toBeInTheDocument();
});
