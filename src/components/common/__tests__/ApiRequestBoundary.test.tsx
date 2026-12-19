import { Text } from 'react-native';

import { ApiError } from '@/core/api';
import { fireEvent, renderWithProviders, screen } from '@/test/render';

import { ApiRequestBoundary } from '../ApiRequestBoundary';

const setup = (props: { data?: string; isPending?: boolean; error?: unknown }) => {
  const onRetry = jest.fn();
  renderWithProviders(
    <ApiRequestBoundary
      data={props.data}
      isPending={props.isPending ?? false}
      error={props.error ?? null}
      onRetry={onRetry}
      skeleton={<Text>skeleton</Text>}
    >
      {data => <Text>{data}</Text>}
    </ApiRequestBoundary>
  );
  return { onRetry };
};

describe('ApiRequestBoundary', () => {
  it('shows the skeleton on first load', () => {
    setup({ isPending: true });
    expect(screen.getByText('skeleton')).toBeOnTheScreen();
  });

  it('shows a friendly error with retry', () => {
    const { onRetry } = setup({ error: new ApiError('boom', 'network') });
    expect(screen.getByText(/No internet connection/)).toBeOnTheScreen();
    fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalled();
  });

  it('keeps showing data when a refetch fails', () => {
    setup({ data: 'cached', error: new ApiError('boom', 'http', 500) });
    expect(screen.getByText('cached')).toBeOnTheScreen();
  });
});
