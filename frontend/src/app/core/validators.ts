import { AbstractControl, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';

// Angular accepte "a@b" comme e-mail valide ; on exige un vrai domaine : a@b.tn, a@b.com...
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const emailValidators = [Validators.required, Validators.pattern(EMAIL_PATTERN), Validators.maxLength(254)];

// Refuse un champ rempli uniquement d'espaces (Validators.required l'accepterait).
export const notBlank: ValidatorFn = (control: AbstractControl): ValidationErrors | null =>
  typeof control.value === 'string' && control.value.length > 0 && control.value.trim() === '' ? { blank: true } : null;
