import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';
import api from './api';

jest.mock('./api', () => ({
  post: jest.fn().mockResolvedValue({ data: { status: 0 } })
}));

afterEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
  window.history.replaceState({}, '', '/');
});

test('does not verify a token when nobody is logged in', () => {
  render(<App />);

  expect(api.post).not.toHaveBeenCalled();
});

test('sends the stored token in both the body and authorization header', async () => {
  localStorage.setItem('token', 'verify-me');

  render(<App />);

  await waitFor(() => {
    expect(api.post).toHaveBeenCalledWith(
      process.env.REACT_APP_verifytoken,
      { token: 'verify-me' },
      { headers: { Authorization: 'Bearer verify-me' } }
    );
  });
});

test('clears an invalid token when verification responds with 401', async () => {
  api.post.mockRejectedValueOnce({ response: { status: 401 } });
  localStorage.setItem('token', 'expired-token');
  localStorage.setItem('username', 'Test User');
  window.history.pushState({}, '', '/dashboard');

  render(<App />);

  await waitFor(() => {
    expect(localStorage.getItem('token')).toBeNull();
    expect(localStorage.getItem('username')).toBeNull();
    expect(window.location.pathname).toBe('/login');
  });
});

test('keeps the shared header and footer on the authenticated dashboard', () => {
  localStorage.setItem('token', 'test-token');
  localStorage.setItem('username', 'Test User');
  window.history.pushState({}, '', '/dashboard');

  render(<App />);

  expect(screen.getByRole('banner')).toBeInTheDocument();
  expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  expect(screen.getByText('Welcome Back, Admin!')).toBeInTheDocument();
  expect(screen.getAllByText('Test User').length).toBeGreaterThanOrEqual(1);
});

test('opens the All Blogs page from its sidebar link', () => {
  localStorage.setItem('token', 'test-token');
  window.history.pushState({}, '', '/dashboard');

  render(<App />);

  fireEvent.click(screen.getByRole('link', { name: /All Blogs/ }));

  expect(window.location.pathname).toBe('/dashboard/blogs');
  expect(screen.getByText('Create, review, and manage blog posts.')).toBeInTheDocument();
});

test('redirects to login when an admin page is opened without a token', () => {
  window.history.pushState({}, '', '/dashboard/categories');

  render(<App />);

  expect(screen.getByRole('heading', { name: 'Login Now' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/login');
  expect(screen.queryByRole('navigation', { name: 'Admin pages' })).not.toBeInTheDocument();
});

test('redirects to login when the token is removed while viewing an admin page', () => {
  localStorage.setItem('token', 'test-token');
  window.history.pushState({}, '', '/dashboard/categories');

  render(<App />);

  act(() => {
    localStorage.removeItem('token');
    window.dispatchEvent(new Event('auth-change'));
  });

  expect(screen.getByRole('heading', { name: 'Login Now' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/login');
});
