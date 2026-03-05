import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

import { PricingService } from './pricing.service';
import { Pricing } from './pricing.model';
import { PricingEditDialogComponent } from './pricing-edit.dialog.component';
import { AuthService } from './auth.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  standalone: true,
  selector: 'app-pricing',
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatInputModule,
    MatDialogModule,
    FormsModule,
    MatSnackBarModule,
    MatPaginatorModule
],
  templateUrl: './pricing.component.html'
})
export class PricingComponent implements OnInit {

  pricing: Pricing[] = [];
  displayedColumns = ['storeId','sku','productName','price','pricingDate','actions'];
  isAdmin = false;

  filters = { storeId: '', sku: '', date: '' };

  totalElements=0;
  pageSize=10;
  currentPage=0;

  constructor(
    private pricingService: PricingService,
    private dialog: MatDialog,
    private auth: AuthService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.isAdmin = this.auth.hasRole('ROLE_ADMIN');
    this.load();
  }


  load() {
     const params = {
      storeId: this.filters.storeId || '',
      sku: this.filters.sku || '',
      date: this.filters.date || '',
      page: this.currentPage, // Note: Backend uses 0-based index
      size: this.pageSize
    };

    this.pricingService.search(params).subscribe(
      {
        next:(res:any)=>{
          console.log('Backend Response:', res); // DEBUG: Check if 'content' exists here
        this.pricing=[...(res.content || [])];
        this.totalElements=res.totalElements || 0;
      },
      error:(err)=>this.showNotification("Failed to load the data",true)
    });
  }

  onPageChange(event:PageEvent){
    this.currentPage=event.pageIndex;
    this.pageSize=event.pageSize;
    this.load();
  }
  
  showNotification(message: string, isError: boolean = false) {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: isError ? ['error-snackbar'] : ['success-snackbar']
    });
  }

  upload(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.pricingService.uploadCsv(file).subscribe({
    next: (res: any) => {
      alert(res.message || "File uploaded successfully");
      this.load(); 
    },
    error: (errorMessage: string) => { 
      alert("Upload Failed: " + errorMessage);
    }
  });
}

 edit(row: Pricing) {
    console.log('1. Row clicked:', row);
    if (!this.dialog) {
        console.error('STEP 2 ERROR: MatDialog service is not injected!');
        return;
    }
    // PASS THE ENTIRE ROW: This allows the dialog to see SKU, Product Name, etc.
    const ref = this.dialog.open(PricingEditDialogComponent, {
      width: '400px',
      data: { ...row } // Using spread operator to avoid direct mutation of the table row
    });

    ref.afterClosed().subscribe(updatedData => {
      console.log('2. Data from Dialog:', updatedData);
      if (updatedData) {
        // CALL GENERIC UPDATE: Send the ID and the whole updated object
        this.pricingService.updatePricingRecord(row.id, updatedData)
          .subscribe({
            next: () => this.load(),
            error: (err) => alert("Update Failed: " + err)
          });
      }
    });
}
}