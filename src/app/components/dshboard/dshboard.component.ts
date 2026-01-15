import { Component, OnInit } from '@angular/core';
import { User } from '../../entities/User';
import { UserService } from '../../service/user.service';
import { LaptopService } from '../../service/laptop.service';
import { Laptop } from '../../entities/Laptop';
import { Rental } from '../../entities/Rental';
import { RentalService } from '../../service/rental.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dshboard',
  standalone: false,
  templateUrl: './dshboard.component.html',
  styleUrl: './dshboard.component.css'
})
export class DshboardComponent implements OnInit{
  activeTab = 'home';
  currentDate = new Date().toDateString();
  selectedBrand = 'all';
  user: User[] = [];
  laptop: Laptop[] = [];
  rentals: Rental[] = [];

  newLaptop: Partial<Laptop> = {
    brand: '',
    model: '',
    specs: '',
    lap_condition: 'Good',
    availability: true,
    rentals: [],
  };

  selectedFile: File | null = null;
  imagePreview: string = '';

  editLaptop: Partial<Laptop> = {};  // typed as Partial<Laptop>
  editIndex: number = -1;
  editSelectedFile: File | null = null; // Holds new image file for edit
  showModal = false;

  constructor(
    private userService: UserService,
    private laptopService: LaptopService,
    private rentalService: RentalService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getAllUsers();
    this.getAllLaptops();
    this.getAllRentals();
  }

  // ========== Tab Handling ==========
  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  setBrandFilter(brand: string) {
    this.selectedBrand = brand;
  }

  get filteredAvailableLaptops(): Laptop[] {
    const available = this.laptop.filter(l => l.availability);
    if (this.selectedBrand.toLowerCase() === 'all') return available;
    if (this.selectedBrand.toLowerCase() === 'other') {
      return available.filter(
        l => !['hp', 'dell', 'lenovo'].includes((l.brand ?? '').toLowerCase())
      );
    }
    return available.filter(
      l => l.brand?.toLowerCase() === this.selectedBrand.toLowerCase()
    );
  }

  // ========== Dashboard Stats ==========
  get laptopCount(): number {
    return this.laptop.length;
  }

  get availableLaptops(): number {
    return this.laptop.filter(l => l.availability).length;
  }

  get userCount(): number {
    return this.user.length;
  }

  get rentalCount(): number {
    return this.rentals.length;
  }

  // ========== Data Loading ==========
  getAllUsers() {
    this.userService.getAllUsers().subscribe(data => {
      this.user = data;
    });
  }

  getAllLaptops() {
    this.laptopService.getAllLaptops().subscribe(data => {
      this.laptop = data;
    });
  }

  getAllRentals() {
    this.rentalService.getAllRentals().subscribe(data => {
      this.rentals = data;
    });
  }

  // ========== Laptop Management ==========
  addLaptop() {
    if (!this.newLaptop.brand || !this.newLaptop.model) {
      alert('Brand and Model are required');
      return;
    }

    if (!this.selectedFile) {
      alert('Please select an image for the laptop');
      return;
    }

    this.laptopService.postLaptopWithImage(this.newLaptop, this.selectedFile).subscribe(
      saved => {
        this.laptop.push(saved);
        this.resetLaptopForm();
      },
      error => {
        alert('Failed to add laptop: ' + error.message);
      }
    );
  }

  resetLaptopForm() {
    this.newLaptop = {
      brand: '',
      model: '',
      specs: '',
      lap_condition: 'Good',
      availability: true,
      rentals: [],
    };
    this.selectedFile = null;
    this.imagePreview = '';
  }

  onImageSelected(event: any) {
    const file = event.target.files?.[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = e => {
        this.imagePreview = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  // ========== Edit Laptop ==========
  openEdit(index: number) {
    this.editIndex = index;
    this.editLaptop = { ...this.laptop[index] };
    this.editSelectedFile = null; // reset edit image file
    this.showModal = true;
  }

  onEditImageSelected(event: any) {
    const file = event.target.files?.[0];
    if (file) {
      this.editSelectedFile = file;
    }
  }

  saveEdit() {
    if (this.editIndex < 0 || !this.editLaptop.laptopId) return;

    this.laptopService
      .updateLaptopWithImage(this.editLaptop.laptopId, this.editLaptop, this.editSelectedFile ?? undefined)
      .subscribe(
        updatedLaptop => {
          this.laptop[this.editIndex] = updatedLaptop;
          this.showModal = false;
        },
        error => {
          alert('Failed to update laptop: ' + error.message);
        }
      );
  }

  deleteLaptop(index: number) {
    const laptopId = this.laptop[index].laptopId;
    if (!laptopId) return;
    if (confirm('Are you sure you want to delete this laptop?')) {
      this.laptopService.deleteLaptop(laptopId).subscribe(() => {
        this.laptop.splice(index, 1);
      });
    }
  }

  closeEdit(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('modal')) {
      this.showModal = false;
    }
  }

  logout() {
    this.router.navigate(['']);
  
 }
}


