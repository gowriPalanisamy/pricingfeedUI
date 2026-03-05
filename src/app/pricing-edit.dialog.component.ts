// import { Component, inject } from '@angular/core';
// import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
// import { MatButtonModule } from '@angular/material/button';
// import { MatInputModule } from '@angular/material/input';
// import { FormsModule } from '@angular/forms';

// @Component({
//   standalone: true,
//   imports: [
//     MatDialogModule,
//     MatButtonModule,
//     MatInputModule,
//     FormsModule
//   ],
//   template: `
//     <h2>Edit Price</h2>

//     <mat-form-field appearance="outline">
//       <input matInput type="number" [(ngModel)]="data.price">
//     </mat-form-field>

//     <div style="margin-top:16px">
//       <button mat-raised-button color="primary" [mat-dialog-close]="data.price">
//         Save
//       </button>
//     </div>
//   `
// })
// export class PricingEditDialog {

//   // ✅ Modern Angular DI (NO decorators)
//   data = inject<{ price: number }>(MAT_DIALOG_DATA);

// }

import { Component, inject, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-pricing-edit-dialog',
  standalone: true,
  imports: [
    MatDialogModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule, 
    FormsModule
  ],
  templateUrl: './pricing-edit.dialog.component.html',
  styleUrls: ['./pricing-edit.dialog.component.css']
})
export class PricingEditDialogComponent {
  // Use the inject function instead of constructor parameters
  public dialogRef = inject(MatDialogRef<PricingEditDialogComponent>);
  public data = inject(MAT_DIALOG_DATA);

  // No constructor needed at all!

  onCancel(): void {
    this.dialogRef.close();
  }
}