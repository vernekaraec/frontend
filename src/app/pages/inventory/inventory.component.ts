import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inventory',
  imports: [FormsModule, CommonModule],
  templateUrl: './inventory.component.html',
  styleUrl: './inventory.component.css'
})
export class InventoryComponent {

  isUpdateMode: boolean = false;
  httpClient = inject(HttpClient);
  inventoryDto: any;

  postResponseData: any;

  inventoryData = {
    id: 0,
    name: "",
    stockAvailable: 0,
    reorder: 0
  }

  ngOnInit() {
    this.loadInventoryData();
  }

  resetFormData() {
    this.inventoryData.id = 0;
    this.inventoryData.name = "";
    this.inventoryData.stockAvailable = 0;
    this.inventoryData.reorder = 0;
    this.isUpdateMode = false;
  }

  loadInventoryData() {
    let apiurl = 'https://localhost:44330/api/Inventory';
    this.httpClient.get(apiurl).subscribe({
      next: data => {
        this.inventoryDto = data;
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

  onSubmit() {
    let apiurl = 'https://localhost:44330/api/Inventory';
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        Authorization: 'Anant-Identity-token'
      })
    };

    if (!this.isUpdateMode) {
      this.httpClient.post(apiurl, this.inventoryData, httpOptions).subscribe({
        next: data => {
          this.postResponseData = data;
          console.log('POST Request is successful', data);
        },
        error: error => {
          console.error('Error occurred during POST request', error);
        },
        complete: () => {
          console.log('POST Request completed');
          alert('Inventory data submitted successfully!' + JSON.stringify(this.postResponseData));
          this.loadInventoryData();
        }
      });
    }
    else {
      this.httpClient.put(apiurl+`/${this.inventoryData.id}`, this.inventoryData, httpOptions).subscribe({
        next: data => {
          this.postResponseData = data;
          console.log('PUT Request is successful', data);
        },
        error: error => {
          console.error('Error occurred during PUT request', error);
        },
        complete: () => {
          console.log('PUT Request completed');
          alert('Inventory data updated successfully!' + JSON.stringify(this.postResponseData));
          this.loadInventoryData();
          this.resetFormData();
          this.isUpdateMode = false;
        }
      });
    }
  }

  onEdit(item: any) {
    this.inventoryData.id = item.id;
    this.inventoryData.name = item.name;
    this.inventoryData.stockAvailable = item.stockAvailable;
    this.inventoryData.reorder = item.reorder;
    this.isUpdateMode = true;
  }

  onDelete(productId: number) {
    const isDelete = confirm('Are you sure you want to delete this inventory item?');
    if (!isDelete) {
      return;
    }

    let apiurl = `https://localhost:44330/api/Inventory/${productId}`;
    this.httpClient.delete(apiurl).subscribe({
      next: data => {
        console.log('DELETE Request is successful', data);
      },
      error: error => {
        console.error('Error occurred during DELETE request', error);
      },
      complete: () => {
        console.log('DELETE Request completed');
        alert('Inventory item deleted successfully!');
        this.loadInventoryData();
      }
    });
  }
}
