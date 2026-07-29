import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { collection, collectionData, Firestore } from '@angular/fire/firestore';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Observable } from 'rxjs';
import { DialogAddUser } from '../dialog-add-user/dialog-add-user';
import { User as UserModel } from '../models/user.class';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [
    AsyncPipe,
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
    MatIconModule,
    MatTooltipModule,
    RouterLink
  ],
  templateUrl: './user.html',
  styleUrl: './user.scss'
})
export class User {
  private readonly dialog = inject(MatDialog);
  private readonly firestore = inject(Firestore);

  users$: Observable<UserModel[]>;

  constructor() {
    const usersCollection = collection(
      this.firestore,
      'users'
    );

    this.users$ = collectionData(usersCollection, {
      idField: 'id'
    }) as Observable<UserModel[]>;
  }

  openDialog(): void {
    this.dialog.open(DialogAddUser, {
      autoFocus: 'dialog'
    });
  }
}