import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-customer-details-dialog',
  imports: [FormsModule, CommonModule],
  templateUrl: './customer-details-dialog.component.html',
  styleUrl: './customer-details-dialog.component.css'
})
export class CustomerDetailsDialogComponent {

  httpClient = inject(HttpClient);
  modal = inject(NgbActiveModal);
  postResponseData: any;
  isDataUpdateMode: boolean = false;
  customersDto: any;
  customerData = {
    id: 0,
    name: "",
    email: "",
    phoneNumber: "",
    pinCode: ""
  }

  onSubmit() {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        Authorization: 'Anant-Identity-token'
      })
    };

    if (!this.isDataUpdateMode) {
      let apiurl = 'https://localhost:44330/api/Customer';
      this.httpClient.post(apiurl, this.customerData).subscribe({
        next: data => {
          this.postResponseData = data;
          console.log('POST Request is successful', data);
        },
        error: error => {
          console.error('Error occurred during POST request', error);
        },
        complete: () => {
          console.log('POST Request completed');
          alert('Customer data submitted successfully!' + JSON.stringify(this.postResponseData));
          this.modal.close({event : 'closed'});
        }
      });
    }
    else {
      let apiurl = `https://localhost:44330/api/Customer/${this.customerData.id}`;
      this.httpClient.put(apiurl, this.customerData, httpOptions).subscribe({
        next: data => {
          this.postResponseData = data;
          console.log('PUT Request is successful', data);
        },
        error: error => {
          console.error('Error occurred during PUT request', error);
        },
        complete: () => {
          console.log('PUT Request completed');
          alert('Customer data updated successfully!' + JSON.stringify(this.postResponseData));
          this.isDataUpdateMode = false;
          this.modal.close({event : 'closed'});
        }
      });
    }
  }
}
