import { Component, OnInit } from '@angular/core';
import { Laptop } from '../../entities/Laptop';
import { Rental } from '../../entities/Rental';
import { LaptopService } from '../../service/laptop.service';
import { RentalService } from '../../service/rental.service';
import { UserService } from '../../service/user.service';
import { Router } from '@angular/router';
import { User } from '../../entities/User';

@Component({
  selector: 'app-user-dash',
  standalone: false,
  templateUrl: './user-dash.component.html',
  styleUrl: './user-dash.component.css'
})
export class UserDashComponent implements OnInit {
activeTab: string = 'available';
  laptops: Laptop[] = [];
  filteredLaptops: Laptop[] = [];
  rentals: Rental[] = [];
  selectedBrand: string = 'all';

  rentModalVisible = false;
  selectedLaptop: Laptop | null = null;
  currentUser: User | null = null;
  userRentals: Rental[] = [];

  constructor(private laptopService: LaptopService,private rentalService: RentalService,
    private userService: UserService,private router: Router) {}

  ngOnInit(): void {
    this.getCurrentUser();
    this.loadLaptops();
  //   this.loadRentals();
   }

  getCurrentUser() {
    // For simplicity, you can use localStorage or your AuthService
    const userString = localStorage.getItem('currentUser');
    if (userString) {
      this.currentUser = JSON.parse(userString);
    }
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  setBrandFilter(brand: string) {
    this.selectedBrand = brand;
    this.filterLaptops();
  }

  filterLaptops() {
    const available = this.laptops.filter(l => l.availability);
    if (this.selectedBrand === 'all') {
      this.filteredLaptops = available;
    } else if (this.selectedBrand === 'other') {
      this.filteredLaptops = available.filter(
        l => !['hp', 'dell', 'lenovo'].includes((l.brand || '').toLowerCase())
      );
    } else {
      this.filteredLaptops = available.filter(
        l => (l.brand || '').toLowerCase() === this.selectedBrand.toLowerCase()
      );
    }
  }

  loadLaptops() {
    this.laptopService.getAllLaptops().subscribe(data => {
      this.laptops = data;
      this.filterLaptops();
    });
  }

  // loadRentals() {
  //   this.rentalService.getAllRentals().subscribe(data => {
  //     if (this.currentUser) {
  //       this.userRentals = data.filter(r => r.user?.userId === this.currentUser?.userId);
  //     }
  //   });
  // }

  openRentModal(laptop: Laptop) {
    this.selectedLaptop = laptop;
    this.rentModalVisible = true;
  }

  // confirmRent() {
  //   if (!this.selectedLaptop || !this.currentUser) return;

  //   const rental: Partial<Rental> = {
  //     user: this.currentUser,
  //     laptop: this.selectedLaptop,
  //     rentalDate: new Date().toISOString().slice(0, 10),
  //     returnDate: '', // You can let backend set it or add a form input
  //     status: 'Ongoing'
  //   };

  //   this.rentalService.createRental(rental).subscribe(() => {
  //     alert(`Rental submitted for ${this.selectedLaptop?.brand} ${this.selectedLaptop?.model}`);
  //     this.rentModalVisible = false;
  //     this.loadLaptops();
  //     this.loadRentals();
  //   });
  // }

  closeRentModal() {
    this.rentModalVisible = false;
    this.selectedLaptop = null;
  }

  logout() {
    localStorage.clear();
    this.router.navigate([""]);
  }
}
