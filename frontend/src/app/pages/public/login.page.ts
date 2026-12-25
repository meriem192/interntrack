import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { getErrorMessage } from '../../core/error-message';
import { homePathFor } from '../../core/roles';
import { emailValidators } from '../../core/validators';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="auth-card">
      <h1>Connexion</h1>
      <form [formGroup]="form" (ngSubmit)="submit()" class="form" novalidate>
        <label class="field">
          E-mail
          <input type="email" formControlName="email" autocomplete="email" />
          @if (invalid('email')) {
            <small class="field-error">Saisissez une adresse e-mail valide.</small>
          }
        </label>

        <label class="field">
          Mot de passe
          <input type="password" formControlName="password" autocomplete="current-password" />
          @if (invalid('password')) {
            <small class="field-error">Le mot de passe est obligatoire.</small>
          }
        </label>

        @if (errorMessage(); as message) {
          <p role="alert" class="form-error">{{ message }}</p>
        }

        <button type="submit" class="btn" [disabled]="submitting()">
          {{ submitting() ? 'Connexion…' : 'Se connecter' }}
        </button>
      </form>
      <p>Pas encore de compte ? <a routerLink="/register">Créer un compte</a></p>
    </section>
  `,
})
export class LoginPage {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly form = this.fb.nonNullable.group({
    email: ['', emailValidators],
    password: ['', Validators.required],
  });
  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected invalid(name: 'email' | 'password'): boolean {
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

    const { email, password } = this.form.getRawValue();
    this.auth.login(email.trim(), password).subscribe({
      next: (user) => this.router.navigateByUrl(this.returnUrl() ?? homePathFor(user.role)),
      error: (error: unknown) => {
        this.submitting.set(false);
        this.errorMessage.set(
          error instanceof HttpErrorResponse && error.status === 401
            ? 'E-mail ou mot de passe incorrect.'
            : getErrorMessage(error),
        );
      },
    });
  }

  /** Page demandée avant la redirection vers /login (acceptée seulement si c'est un chemin interne). */
  private returnUrl(): string | null {
    const url = this.route.snapshot.queryParamMap.get('returnUrl');
    return url && url.startsWith('/') && !url.startsWith('//') ? url : null;
  }
}
