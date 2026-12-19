import { useMutation } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import { getErrorMessage } from '@/core/api';
import { useTranslation } from '@/hooks/useTranslation';
import { useAuthStore } from '@/stores/authStore';

import { AuthAnalytics } from '../analytics/AuthAnalytics';
import { type ILoginFormErrors } from '../models/auth.interface';
import { loginAsync } from '../services/auth.service';
import { MIN_PASSWORD_LENGTH, validateLogin } from '../utils/validateLogin';

export const useLogin = () => {
  const { t } = useTranslation();
  const signIn = useAuthStore(s => s.signIn);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<ILoginFormErrors>({});

  useEffect(() => {
    AuthAnalytics.loginViewed();
  }, []);

  const mutation = useMutation({
    mutationFn: loginAsync,
    onSuccess: async ({ user, tokens }) => {
      await signIn(user, tokens);
      AuthAnalytics.loginSucceeded();
    },
    onError: error => AuthAnalytics.loginFailed(getErrorMessage(error)),
  });

  const submit = () => {
    const result = validateLogin({ email, password });
    setErrors({
      email: result.fields.includes('email') ? t('auth.invalidEmail') : undefined,
      password: result.fields.includes('password')
        ? t('auth.shortPassword', { min: MIN_PASSWORD_LENGTH })
        : undefined,
    });
    if (!result.valid) return;
    AuthAnalytics.loginSubmitted();
    mutation.mutate(result.data);
  };

  return {
    email,
    password,
    setEmail,
    setPassword,
    errors,
    submit,
    isSubmitting: mutation.isPending,
    submitError: mutation.error ? getErrorMessage(mutation.error) : undefined,
  };
};
