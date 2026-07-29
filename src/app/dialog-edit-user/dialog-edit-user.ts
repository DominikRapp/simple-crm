import {
  Component,
  EnvironmentInjector,
  inject,
  runInInjectionContext
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  doc,
  Firestore,
  updateDoc
} from '@angular/fire/firestore';

import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { User } from '../models/user.class';

@Component({
  selector: 'app-dialog-edit-user',
  imports: [
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatButtonModule,
    MatProgressBarModule
  ],
  templateUrl: './dialog-edit-user.html',
  styleUrl: './dialog-edit-user.scss',
  providers: [
    provideNativeDateAdapter()
  ]
})
export class DialogEditUser {
  private readonly dialogRef =
    inject(MatDialogRef<DialogEditUser>);

  private readonly data =
    inject<User>(MAT_DIALOG_DATA);

  private readonly firestore =
    inject(Firestore);

  private readonly injector =
    inject(EnvironmentInjector);

  user = new User(this.data);

  birthDate: Date | null = this.user.birthDate
    ? new Date(this.user.birthDate)
    : null;

  loading = false;

  async saveUser(): Promise<void> {
    if (this.loading || !this.user.id) {
      return;
    }

    this.loading = true;

    try {
      if (this.birthDate) {
        this.user.birthDate = this.birthDate.getTime();
      }

      await runInInjectionContext(this.injector, () => {
        const userDocument = doc(
          this.firestore,
          'users',
          this.user.id
        );

        return updateDoc(userDocument, {
          firstName: this.user.firstName,
          lastName: this.user.lastName,
          email: this.user.email,
          birthDate: this.user.birthDate
        });
      });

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