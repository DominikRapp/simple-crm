import {
  Component,
  EnvironmentInjector,
  inject,
  runInInjectionContext
} from '@angular/core';

import { AsyncPipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  firstValueFrom,
  Observable
} from 'rxjs';

import {
  doc,
  docData,
  Firestore
} from '@angular/fire/firestore';

import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import {
  MatDialog,
  MatDialogModule
} from '@angular/material/dialog';

import { User } from '../models/user.class';
import { DialogEditUser } from '../dialog-edit-user/dialog-edit-user';
import { DialogEditAddress } from '../dialog-edit-address/dialog-edit-address';

@Component({
  selector: 'app-user-detail',
  imports: [
    AsyncPipe,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatDialogModule
  ],
  templateUrl: './user-detail.html',
  styleUrl: './user-detail.scss'
})
export class UserDetail {
  private route = inject(ActivatedRoute);
  private firestore = inject(Firestore);
  private injector = inject(EnvironmentInjector);
  private dialog = inject(MatDialog);

  userId = this.route.snapshot.paramMap.get('id') ?? '';

  user$: Observable<User> = runInInjectionContext(
    this.injector,
    () => {
      const userDocument = doc(
        this.firestore,
        'users',
        this.userId
      );

      return docData(userDocument, {
        idField: 'id'
      }) as Observable<User>;
    }
  );

  async editUserDetail(): Promise<void> {
    const user = await firstValueFrom(this.user$);

    this.dialog.open(DialogEditUser, {
      data: user
    });
  }

  async editMenu(): Promise<void> {
    const user = await firstValueFrom(this.user$);

    this.dialog.open(DialogEditAddress, {
      data: user
    });
  }
}