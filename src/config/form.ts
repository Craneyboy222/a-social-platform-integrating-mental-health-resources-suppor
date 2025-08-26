export const FORM_CONFIG = {
  validation: {
    usernameMinLength: 3,
    passwordMinLength: 8,
    emailPattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  },
  errorMessages: {
    required: 'This field is required.',
    invalidEmail: 'Please enter a valid email address.',
    shortPassword: 'Password must be at least 8 characters long.'
  }
};