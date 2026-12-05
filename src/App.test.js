import { render, screen } from '@testing-library/react';
import App from './App';

test('renders task manager and loads tasks', async () => {
  const previousFetch = global.fetch;
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => [
    { _id: '1', title: 'Study SQL', description: 'Practice joins', priority: 'High', status: 'Pending' }
  ] });
  try {
    render(<App />);
    expect(screen.getByRole('heading', { name: /student task manager/i })).toBeInTheDocument();
    expect(await screen.findByText('Study SQL')).toBeInTheDocument();
  } finally {
    global.fetch = previousFetch;
  }
});
