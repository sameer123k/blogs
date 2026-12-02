import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./api', () => ({
  post: jest.fn().mockResolvedValue({ data: { status: 0 } })
}));

afterEach(() => {
  localStorage.clear();
  window.history.replaceState({}, '', '/');
});

test('keeps the shared header and footer on the authenticated dashboard', () => {
  localStorage.setItem('token', 'test-token');
  localStorage.setItem('username', 'Test User');
  window.history.pushState({}, '', '/dashboard');

  render(<App />);

  expect(screen.getByRole('banner')).toBeInTheDocument();
  expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  expect(screen.getByText('Welcome Back, Admin!')).toBeInTheDocument();
  expect(screen.getByText('Test User')).toBeInTheDocument();
});
