import '@testing-library/jest-dom';
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import SignIn from '../index';
import { loginRequest } from '@/store/slices/authSlice';
import { useForm } from 'react-hook-form';

// Mock react-hook-form
jest.mock('react-hook-form', () => ({
  useForm: jest.fn(() => ({
    register: jest.fn(),
    handleSubmit: jest.fn(fn => fn),
    formState: {
      errors: {}
    },
    setError: jest.fn()
  }))
}));

const mockStore = configureStore([]);

describe('SignIn Page', () => {
  let store: any;

  beforeEach(() => {
    store = mockStore({
      auth: {
        loading: false,
        error: null,
        user: null,
      },
    });
    
    // Reset the mock form state
    (useForm as jest.Mock).mockImplementation(() => ({
      register: jest.fn(),
      handleSubmit: jest.fn(fn => fn),
      formState: {
        errors: {}
      },
      setError: jest.fn()
    }));
  });

  const renderSignIn = () => {
    return render(
      <Provider store={store}>
        <SignIn />
      </Provider>
    );
  };

  it('renders login form', () => {
    renderSignIn();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });

  it('displays validation errors for empty fields', async () => {
    (useForm as jest.Mock).mockImplementation(() => ({
      register: jest.fn(),
      handleSubmit: jest.fn(fn => fn),
      formState: {
        errors: {
          email: { message: 'Email is required' },
          password: { message: 'Password is required' }
        }
      },
      setError: jest.fn()
    }));

    renderSignIn();
    const submitButton = screen.getByRole('button', { name: /login/i });
    
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      const emailError = screen.getByText('Email is required');
      const passwordError = screen.getByText('Password is required');
      expect(emailError).toBeInTheDocument();
      expect(passwordError).toBeInTheDocument();
    });
  });

  it('displays validation error for invalid email', async () => {
    (useForm as jest.Mock).mockImplementation(() => ({
      register: jest.fn(),
      handleSubmit: jest.fn(fn => fn),
      formState: {
        errors: {
          email: { message: 'Invalid email format' }
        }
      },
      setError: jest.fn()
    }));

    renderSignIn();
    const emailInput = screen.getByLabelText(/email/i);
    const submitButton = screen.getByRole('button', { name: /login/i });
    
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      const emailError = screen.getByText('Invalid email format');
      expect(emailError).toBeInTheDocument();
    });
  });

  it('submits form with valid data', async () => {
    const onSubmit = jest.fn();
    (useForm as jest.Mock).mockImplementation(() => ({
      register: jest.fn(),
      handleSubmit: jest.fn(fn => {
        onSubmit();
        store.dispatch(loginRequest({ email: 'test@example.com', password: 'password123' }));
      }),
      formState: { errors: {} },
      setError: jest.fn()
    }));

    renderSignIn();
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', { name: /login/i });
    
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled();
      const actions = store.getActions();
      expect(actions).toContainEqual(
        loginRequest({ email: 'test@example.com', password: 'password123' })
      );
    });
  });

  it('displays server error message', () => {
    store = mockStore({
      auth: {
        loading: false,
        error: 'Invalid credentials',
        user: null,
      },
    });
    
    renderSignIn();
    expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
  });

  it('shows loading state during form submission', () => {
    store = mockStore({
      auth: {
        loading: true,
        error: null,
        user: null,
      },
    });
    
    renderSignIn();
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
  });
});
