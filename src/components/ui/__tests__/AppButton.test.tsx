import { fireEvent, renderWithProviders, screen } from '@/test/render';

import { AppButton } from '../AppButton';

describe('AppButton', () => {
  it('calls onPress', () => {
    const onPress = jest.fn();
    renderWithProviders(<AppButton title="Save" onPress={onPress} />);
    fireEvent.press(screen.getByRole('button', { name: 'Save' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('is disabled and busy while loading', () => {
    const onPress = jest.fn();
    renderWithProviders(<AppButton title="Save" onPress={onPress} loading />);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeDisabled();
    expect(button).toBeBusy();
    fireEvent.press(button);
    expect(onPress).not.toHaveBeenCalled();
  });
});
