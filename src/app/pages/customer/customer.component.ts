import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CustomerDetailsDialogComponent } from '../customer-details-dialog/customer-details-dialog.component';
import { HttpClient } from '@angular/common/http';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-customer',
  imports: [CommonModule, FormsModule, CustomerDetailsDialogComponent],
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css'
})

export class CustomerComponent {

  httpClient = inject(HttpClient);
  serviceModel = inject(NgbModal);
  customersDto: any;

  openModal() {
    this.serviceModel.open(CustomerDetailsDialogComponent).result.then((result) => {
      if (result && result.event === 'closed') {
        this.loadCustomerData();
      }
    });
  }

  ngOnInit() {
    this.loadCustomerData();
  }

  loadCustomerData() {
    let apiurl = 'https://localhost:44330/api/Customer';
    this.httpClient.get(apiurl).subscribe({
      next: data => {
        this.customersDto = data;
        console.log('GET Request is successful', data);
      },
      error: error => {
        console.error('Error occurred during GET request', error);
      },
      complete: () => {
        console.log('GET Request completed');
      }
    });
  }

  editCustomer(customer: any) {
    const modalRef = this.serviceModel.open(CustomerDetailsDialogComponent);
    modalRef.componentInstance.customerData = customer;
    modalRef.componentInstance.isDataUpdateMode = true;
    modalRef.result.then((result) => {
      if (result && result.event === 'closed') {
        this.loadCustomerData();
      }
    });
  }

  deleteCustomer(customer: any) {
    if (confirm(`Are you sure you want to delete customer: ${customer.name}?`)) {
      let apiurl = `https://localhost:44330/api/Customer/${customer.id}`;
      this.httpClient.delete(apiurl).subscribe({
        next: data => {
          console.log('DELETE Request is successful', data);
          this.loadCustomerData();
        },
        error: error => {
          console.error('Error occurred during DELETE request', error);
        },
        complete: () => {
          console.log('DELETE Request completed');
          this.loadCustomerData();
        }
      });
    }
  }


}


