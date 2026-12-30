import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

describe('App full feature integration', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('toggles between light and dark mode and persists selection in localStorage', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    // Defaults to light mode
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    const toggleBtn = screen.getByRole('button', { name: /switch to dark mode/i });
    await user.click(toggleBtn);

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem('filesure-theme')).toBe('dark');
    expect(screen.getByRole('button', { name: /switch to light mode/i })).toBeInTheDocument();

    // Simulate page refresh by unmounting and re-rendering
    unmount();
    render(<App />);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(screen.getByRole('button', { name: /switch to light mode/i })).toBeInTheDocument();
  });

  it('shows validation error on empty or whitespace-only input without console errors', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /validate/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter at least one CIN or LLPIN to validate.'
    );

    await user.type(screen.getByLabelText(/paste cins & llpins/i), '   \n   ');
    await user.click(screen.getByRole('button', { name: /validate/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter at least one CIN or LLPIN to validate.'
    );

    expect(consoleErrorSpy).not.toHaveBeenCalled();
  });

  it('processes mixed batch where invalid lines do not block later valid lines, including unknown codes and duplicates', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const user = userEvent.setup();
    render(<App />);

    const mixedBatch = [
      'L17110MH1973PLC01978', // invalid 20-char CIN first
      '  l17110mh1973plc019786  ', // valid lowercase + spaces
      'L17110ZZ1973PLC019786', // unknown state code -> uncertain
      'L17110MH1973XYZ019786', // unknown company type -> uncertain
      'AAA-1234', // valid LLPIN
      'aaa1234', // duplicate LLPIN
      'ABCDE1234F', // invalid unrecognized
    ].join('\n');

    await user.type(screen.getByLabelText(/paste cins & llpins/i), mixedBatch);
    await user.click(screen.getByRole('button', { name: /validate/i }));

    await waitFor(() => {
      expect(screen.getByLabelText('Validation Summary')).toBeInTheDocument();
    });

    // Ensure valid lines after the initial invalid line were still processed
    expect(screen.getByText('L17110MH1973PLC019786')).toBeInTheDocument();
    expect(screen.getAllByText('AAA-1234').length).toBe(2);
    expect(screen.getByText('Duplicate (Line 5)')).toBeInTheDocument();
    expect(screen.getByText(/Unrecognized state code 'ZZ'/)).toBeInTheDocument();
    expect(screen.getByText(/Unknown company classification 'XYZ'/)).toBeInTheDocument();
    // 7 result rows + 1 mention in McaNoticeBanner = 8
    expect(screen.getAllByText(/Not Checked/).length).toBe(8);

    expect(consoleErrorSpy).not.toHaveBeenCalled();
  });

  it('supports search, type filter, status filter, CSV export, and clear', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const createObjectURLMock = vi.fn(() => 'blob:mock-url');
    const revokeObjectURLMock = vi.fn();
    vi.stubGlobal('URL', {
      ...URL,
      createObjectURL: createObjectURLMock,
      revokeObjectURL: revokeObjectURLMock,
    });
    const anchorClickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => {});

    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /load sample data/i }));

    await waitFor(() => {
      expect(screen.getByLabelText('Validation Summary')).toBeInTheDocument();
    });

    // Search by state name
    const searchInput = screen.getByLabelText('Search results');
    await user.type(searchInput, 'Karnataka');
    expect(screen.getByText('U72900KA2020PTC999999')).toBeInTheDocument();
    expect(screen.queryByText('L17110MH1973PLC019786')).not.toBeInTheDocument();

    // Clear search, filter by status = uncertain
    await user.clear(searchInput);
    await user.selectOptions(screen.getByLabelText('Filter by format status'), 'uncertain');
    expect(screen.getByText('L17110MH1973XYZ019786')).toBeInTheDocument();
    expect(screen.queryByText('L17110MH1973PLC019786')).not.toBeInTheDocument();

    // Reset status filter, filter by type = LLPIN
    await user.selectOptions(screen.getByLabelText('Filter by format status'), 'ALL');
    await user.selectOptions(screen.getByLabelText('Filter by identifier type'), 'LLPIN');
    expect(screen.getAllByText('AAA-1234').length).toBeGreaterThan(0);

    // Trigger CSV export
    await user.click(screen.getByRole('button', { name: /export csv/i }));
    expect(createObjectURLMock).toHaveBeenCalledTimes(1);
    expect(anchorClickSpy).toHaveBeenCalledTimes(1);
    expect(revokeObjectURLMock).toHaveBeenCalledWith('blob:mock-url');

    // Clear resets everything
    await user.click(screen.getByRole('button', { name: /clear/i }));
    expect(screen.queryByLabelText('Validation Summary')).not.toBeInTheDocument();

    expect(consoleErrorSpy).not.toHaveBeenCalled();
  });

  it('does not overwrite existing input when Load Sample Data is clicked and shows warning', async () => {
    const user = userEvent.setup();
    render(<App />);

    const textarea = screen.getByLabelText(/paste cins & llpins/i) as HTMLTextAreaElement;
    await user.type(textarea, 'L17110MH1973PLC019786');

    await user.click(screen.getByRole('button', { name: /load sample data/i }));

    expect(textarea.value).toBe('L17110MH1973PLC019786');
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Your input already contains data. Clear the input before loading sample data.'
    );
    expect(screen.queryByLabelText('Validation Summary')).not.toBeInTheDocument();

    // Clearing input allows Load Sample Data to work normally
    await user.click(screen.getByRole('button', { name: /clear/i }));
    await user.click(screen.getByRole('button', { name: /load sample data/i }));

    await waitFor(() => {
      expect(screen.getByLabelText('Validation Summary')).toBeInTheDocument();
    });
    expect(textarea.value).toContain('L17110MH1973PLC019786');
  });

  it('preserves even whitespace-only input when Load Sample Data is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    const textarea = screen.getByLabelText(/paste cins & llpins/i) as HTMLTextAreaElement;
    await user.type(textarea, ' ');

    await user.click(screen.getByRole('button', { name: /load sample data/i }));

    expect(textarea.value).toBe(' ');
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Your input already contains data. Clear the input before loading sample data.'
    );
  });
});
