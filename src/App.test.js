import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

beforeAll(() => {
  window.scrollTo = jest.fn();
  window.matchMedia =
    window.matchMedia ||
    ((query) => ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
});

test('renders the headline and every section', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 1, name: /systems teams use to get work approved/i })
  ).toBeInTheDocument();
  ['About', 'Projects', 'Skills'].forEach((name) =>
    expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
  );
  expect(screen.getByRole('heading', { level: 2, name: /let's build something/i })).toBeInTheDocument();
});

test('renders all six selected projects', () => {
  render(<App />);
  ['P2P', 'Cashflow', 'PriceMarkdown', 'Helpdesk', 'PR Tracking System', 'KodiERP'].forEach((name) =>
    expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument()
  );
});

test('main navigation links point at real sections', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: 'Main' });
  within(nav)
    .getAllByRole('link')
    .forEach((link) => {
      const id = link.getAttribute('href').slice(1);
      expect(document.getElementById(id)).not.toBeNull();
    });
});

test('mobile menu opens and closes', async () => {
  render(<App />);
  const toggle = screen.getByRole('button', { name: /open menu/i });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await userEvent.click(toggle);
  expect(screen.getByRole('button', { name: /close menu/i })).toHaveAttribute('aria-expanded', 'true');
  await userEvent.keyboard('{Escape}');
  expect(screen.getByRole('button', { name: /open menu/i })).toHaveAttribute('aria-expanded', 'false');
});

test('pipeline demo advances manually and can be replayed', async () => {
  render(<App />);
  await userEvent.click(screen.getByText(/try the sample approval workflow/i));
  const demo = screen.getByRole('group', { name: /approval workflow demo/i });
  const next = within(demo).getByRole('button', { name: /next step/i });
  await userEvent.click(next);
  await userEvent.click(next);
  await userEvent.click(next);
  expect(next).toBeDisabled();
  expect(within(demo).getAllByText(/PO issued/i).length).toBeGreaterThan(0);
  await userEvent.click(within(demo).getByRole('button', { name: /replay/i }));
  expect(next).toBeEnabled();
});
