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
  selector: 'app-dialog-edit-address',
  imports: [
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressBarModule
  ],
  templateUrl: './dialog-edit-address.html',
  styleUrl: './dialog-edit-address.scss'
})
export class DialogEditAddress {
  private readonly dialogRef =
    inject(MatDialogRef<DialogEditAddress>);

  private readonly data =
    inject<User>(MAT_DIALOG_DATA);

  private readonly firestore =
    inject(Firestore);

  private readonly injector =
    inject(EnvironmentInjector);

  user = new User(this.data);

  loading = false;

  async saveUser(): Promise<void> {
    if (this.loading || !this.user.id) {
      return;
    }

    this.loading = true;

    try {
      await runInInjectionContext(this.injector, () => {
        const userDocument = doc(
          this.firestore,
          'users',
          this.user.id
        );

        return updateDoc(userDocument, {
          street: this.user.street,
          zipCode: this.user.zipCode,
          city: this.user.city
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