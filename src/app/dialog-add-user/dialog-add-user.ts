import { Component, EnvironmentInjector, inject, runInInjectionContext } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { addDoc, collection, Firestore } from '@angular/fire/firestore';
import { MatButton } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { User } from '../models/user.class';

@Component({
  selector: 'app-dialog-add-user',
  imports: [
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatButton,
    MatProgressBarModule,
    MatCardModule
  ],
  templateUrl: './dialog-add-user.html',
  styleUrl: './dialog-add-user.scss',
  providers: [provideNativeDateAdapter()]
})
export class DialogAddUser {
  private readonly firestore = inject(Firestore);
  private readonly injector = inject(EnvironmentInjector);
  private readonly dialogRef =
    inject(MatDialogRef<DialogAddUser>);

  user = new User();
  birthDate: Date | null = null;
  loading = false;

  async saveUser(): Promise<void> {
    if (this.loading) {
      return;
    }

    this.loading = true;

    try {
      if (this.birthDate) {
        this.user.birthDate = this.birthDate.getTime();
      }

      const userDocument = await runInInjectionContext(
        this.injector,
        () => {
          const usersCollection = collection(
            this.firestore,
            'users'
          );

          return addDoc(usersCollection, {
            firstName: this.user.firstName,
            lastName: this.user.lastName,
            email: this.user.email,
            birthDate: this.user.birthDate,
            street: this.user.street,
            zipCode: this.user.zipCode,
            city: this.user.city
          });
        }
      );

      this.user.id = userDocument.id;

      this.dialogRef.close();
    } catch {
      this.loading = false;
    }
  }

  closeDialog(): void {
    if (this.loading) {
      return;
    }

    this.dialogRef.close();
  }
}