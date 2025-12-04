import { render, screen } from '@testing-library/react';
import App from './App';

test('renders React State Checkpoint heading', () => {
  render(<App />);
  const linkElement = screen.getByText(/React State Checkpoint/i);
  expect(linkElement).toBeInTheDocument();
});
