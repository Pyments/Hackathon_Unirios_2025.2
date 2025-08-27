export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export const validateEmail = (email: string): ValidationResult => {
  const errors: string[] = [];

  if (!email.trim()) {
    errors.push("E-mail é obrigatório");
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.push("E-mail deve ter um formato válido");
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validatePassword = (password: string): ValidationResult => {
  const errors: string[] = [];

  if (!password) {
    errors.push("Senha é obrigatória");
  } else {
    if (password.length < 6) {
      errors.push("Senha deve ter pelo menos 6 caracteres");
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validatePasswordConfirmation = (
  password: string,
  confirmPassword: string
): ValidationResult => {
  const errors: string[] = [];

  if (!confirmPassword) {
    errors.push("Confirmação de senha é obrigatória");
  } else if (password !== confirmPassword) {
    errors.push("As senhas não coincidem");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateLoginForm = (
  email: string,
  password: string
): ValidationResult => {
  const emailValidation = validateEmail(email);
  const passwordValidation = validatePassword(password);

  const allErrors = [...emailValidation.errors, ...passwordValidation.errors];

  return {
    isValid: allErrors.length === 0,
    errors: allErrors,
  };
};

export const validateRegisterForm = (
  email: string,
  password: string,
  confirmPassword: string
): ValidationResult => {
  const emailValidation = validateEmail(email);
  const passwordValidation = validatePassword(password);
  const confirmPasswordValidation = validatePasswordConfirmation(
    password,
    confirmPassword
  );

  const allErrors = [
    ...emailValidation.errors,
    ...passwordValidation.errors,
    ...confirmPasswordValidation.errors,
  ];

  return {
    isValid: allErrors.length === 0,
    errors: allErrors,
  };
};
