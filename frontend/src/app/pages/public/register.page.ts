import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { getErrorMessage } from '../../core/error-message';
import { RegisterPayload } from '../../core/models';
import { homePathFor } from '../../core/roles';
import { emailValidators, notBlank } from '../../core/validators';

type RegisterRole = 'STUDENT' | 'COMPANY';

// Vérifie que « confirmer le mot de passe » est identique au mot de passe.
function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  return group.get('password')?.value === group.get('confirm')?.value ? null : { mismatch: true };
}

@Component({
  selector: 'app-register-page',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="auth-card">
      <h1>Créer un compte</h1>
      <form [formGroup]="form" (ngSubmit)="submit()" class="form" novalidate>
        <fieldset class="field role-choice">
          <legend>Je suis</legend>
          <label><input type="radio" formControlName="role" value="STUDENT" /> Étudiant</label>
          <label><input type="radio" formControlName="role" value="COMPANY" /> Entreprise</label>
        </fieldset>

        @if (role() === 'STUDENT') {
          <label class="field">
            Prénom
            <input formControlName="firstName" autocomplete="given-name" />
            @if (invalid('firstName')) {
              <small class="field-error">Le prénom est obligatoire.</small>
            }
          </label>
          <label class="field">
            Nom
            <input formControlName="lastName" autocomplete="family-name" />
            @if (invalid('lastName')) {
              <small class="field-error">Le nom est obligatoire.</small>
            }
          </label>
        } @else {
          <label class="field">
            Nom de l'entreprise
            <input formControlName="companyName" autocomplete="organization" />
            @if (invalid('companyName')) {
              <small class="field-error">Le nom de l'entreprise est obligatoire.</small>
            }
          </label>
        }

        <label class="field">
          E-mail
          <input type="email" formControlName="email" autocomplete="email" />
          @if (invalid('email')) {
            <small class="field-error">Saisissez une adresse e-mail valide.</small>
          }
        </label>

        <label class="field">
          Mot de passe (8 à 72 caractères)
          <input type="password" formControlName="password" autocomplete="new-password" />
          @if (invalid('password')) {
            <small class="field-error">Le mot de passe doit contenir entre 8 et 72 caractères.</small>
          }
        </label>

        <label class="field">
          Confirmer le mot de passe
          <input type="password" formControlName="confirm" autocomplete="new-password" />
          @if (form.controls.confirm.touched && form.hasError('mismatch')) {
            <small class="field-error">Les deux mots de passe ne sont pas identiques.</small>
          }
        </label>

        @if (errorMessage(); as message) {
          <p role="alert" class="form-error">{{ message }}</p>
        }

        <button type="submit" class="btn" [disabled]="submitting()">
          {{ submitting() ? 'Création…' : 'Créer mon compte' }}
        </button>
      </form>
      <p>Déjà inscrit ? <a routerLink="/login">Se connecter</a></p>
    </section>
  `,
})
export class RegisterPage {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly form = this.fb.nonNullable.group(
    {
      role: this.fb.nonNullable.control<RegisterRole>('STUDENT'),
      firstName: ['', [Validators.required, notBlank, Validators.maxLength(100)]],
      lastName: ['', [Validators.required, notBlank, Validators.maxLength(100)]],
      companyName: [{ value: '', disabled: true }, [Validators.required, notBlank, Validators.maxLength(150)]],
      email: ['', emailValidators],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(72)]],
      confirm: ['', Validators.required],
    },
    { validators: passwordsMatch },
  );
  protected readonly role = toSignal(this.form.controls.role.valueChanges, { initialValue: 'STUDENT' as RegisterRole });
  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  constructor() {
    // Les champs d'un autre rôle sont désactivés : ils ne sont ni validés ni envoyés.
    this.form.controls.role.valueChanges.pipe(takeUntilDestroyed()).subscribe((role) => {
      const { firstName, lastName, companyName } = this.form.controls;
      if (role === 'STUDENT') {
        firstName.enable();
        lastName.enable();
        companyName.disable();
      } else {
        firstName.disable();
        lastName.disable();
        companyName.enable();
      }
    });
  }

  protected invalid(name: 'firstName' | 'lastName' | 'companyName' | 'email' | 'password'): boolean {
    const control = this.form.controls[name];
    return control.invalid && control.touched;
  }

  protected submit(): void {
    if (this.submitting()) return; // évite un double envoi
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.errorMessage.set(null);

    // On n'envoie que les champs du rôle choisi : l'API refuse les champs inconnus.
    const v = this.form.getRawValue();
    const base = { email: v.email.trim(), password: v.password };
    const payload: RegisterPayload =
      v.role === 'STUDENT'
        ? { ...base, role: 'STUDENT', firstName: v.firstName.trim(), lastName: v.lastName.trim() }
        : { ...base, role: 'COMPANY', companyName: v.companyName.trim() };

    this.auth.register(payload).subscribe({
      next: (user) => this.router.navigateByUrl(homePathFor(user.role)),
      error: (error: unknown) => {
        this.submitting.set(false);
        this.errorMessage.set(
          error instanceof HttpErrorResponse && error.status === 409
            ? 'Cet e-mail est déjà utilisé.'
            : getErrorMessage(error),
        );
      },
    });
  }
}
