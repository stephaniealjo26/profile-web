import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('renders main heading', () => {
  render(<App />);
  expect(screen.getByText(/my react app/i)).toBeInTheDocument();
});

test('renders greeting with name', () => {
  render(<App />);
  expect(screen.getByText(/hello, john!/i)).toBeInTheDocument();
});

test('renders button', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: /click me/i }))
    .toBeInTheDocument();
});

test('increments counter when clicked', async () => {
  render(<App />);

  const incrementButton = screen.getByText(/increment/i);
  await userEvent.click(incrementButton);

  expect(screen.getByText(/count: 1/i))
    .toBeInTheDocument();
});
