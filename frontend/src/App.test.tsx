import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

// Mock fetch globally
global.fetch = vi.fn();

describe('App Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (global.fetch as any).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve([]),
    });
  });

  it('renders the title', async () => {
    render(<App />);
    expect(screen.getByText('Todo List')).toBeDefined();
  });

  it('shows empty message when no tasks', async () => {
    render(<App />);
    expect(await screen.findByText('Nenhuma tarefa encontrada.')).toBeDefined();
  });
});