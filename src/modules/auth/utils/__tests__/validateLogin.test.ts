import { validateLogin } from '../validateLogin';

describe('validateLogin', () => {
  it('accepts valid credentials and trims email', () => {
    const result = validateLogin({ email: '  ada@example.com ', password: 'secret1' });
    expect(result.valid).toBe(true);
    expect(result.data?.email).toBe('ada@example.com');
  });

  it('flags each invalid field once', () => {
    const result = validateLogin({ email: 'nope', password: '123' });
    expect(result.valid).toBe(false);
    expect(result.fields).toEqual(['email', 'password']);
  });
});
