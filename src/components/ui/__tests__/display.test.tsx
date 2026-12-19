import { fireEvent, renderWithProviders, screen } from '@/test/render';

import { getInitials } from '../AppAvatar';
import { EmptyState } from '../EmptyState';

describe('getInitials', () => {
  it.each([
    ['Ada Lovelace', 'AL'],
    ['  grace   brewster hopper ', 'GB'],
    ['Plato', 'P'],
    ['', ''],
  ])('%p -> %p', (name, expected) => {
    expect(getInitials(name)).toBe(expected);
  });
});

describe('EmptyState', () => {
  it('renders the action only when both label and handler are given', () => {
    const onAction = jest.fn();
    const { rerender } = renderWithProviders(<EmptyState title="Nothing" actionLabel="Reload" />);
    expect(screen.queryByRole('button')).toBeNull();

    rerender(<EmptyState title="Nothing" actionLabel="Reload" onAction={onAction} />);
    fireEvent.press(screen.getByRole('button', { name: 'Reload' }));
    expect(onAction).toHaveBeenCalled();
  });
});
