import { fireEvent, renderWithProviders, screen } from '@/test/render';

import { AppCheckbox } from '../AppCheckbox';
import { AppOtpInput } from '../AppOtpInput';
import { AppSegmentedControl } from '../AppSegmentedControl';
import { AppTextInput } from '../AppTextInput';

describe('AppTextInput', () => {
  it('shows its label and error', () => {
    renderWithProviders(<AppTextInput label="Email" error="Invalid email" />);
    expect(screen.getByLabelText('Email')).toBeOnTheScreen();
    expect(screen.getByText('Invalid email')).toBeOnTheScreen();
  });
});

describe('AppCheckbox', () => {
  it('toggles and exposes checked state', () => {
    const onChange = jest.fn();
    renderWithProviders(<AppCheckbox label="Agree" checked={false} onChange={onChange} />);
    const box = screen.getByRole('checkbox', { name: 'Agree' });
    expect(box).not.toBeChecked();
    fireEvent.press(box);
    expect(onChange).toHaveBeenCalledWith(true);
  });
});

describe('AppSegmentedControl', () => {
  it('selects an option', () => {
    const onChange = jest.fn();
    renderWithProviders(
      <AppSegmentedControl
        value="a"
        onChange={onChange}
        options={[
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B' },
        ]}
      />
    );
    expect(screen.getByRole('radio', { name: 'A' })).toBeSelected();
    fireEvent.press(screen.getByRole('radio', { name: 'B' }));
    expect(onChange).toHaveBeenCalledWith('b');
  });
});

describe('AppOtpInput', () => {
  it('keeps digits only and completes at full length', () => {
    const onChange = jest.fn();
    const onComplete = jest.fn();
    renderWithProviders(
      <AppOtpInput value="" onChange={onChange} onComplete={onComplete} length={4} testID="otp" />
    );
    fireEvent.changeText(screen.getByTestId('otp'), '12a34');
    expect(onChange).toHaveBeenCalledWith('1234');
    expect(onComplete).toHaveBeenCalledWith('1234');
  });
});
