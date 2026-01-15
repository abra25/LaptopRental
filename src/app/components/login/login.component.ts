import { Component } from '@angular/core';
import { UserService } from '../../service/user.service';
import { Router } from '@angular/router';
import { User } from '../../entities/User';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  // Login fields
  username: string = '';
  password: string = '';

  // Register fields
  fullName: string = '';
  regNo: string = '';
  email: string = '';
  role: string = '';

  // State
  isModalOpen: boolean = false;
  isLoginMode: boolean = true;
  message: string | null = null;

  constructor(private userService: UserService, private router: Router) {}

  openModal() {
    this.isModalOpen = true;
    this.isLoginMode = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.clearForm();
  }

  outsideClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (target.classList.contains('modal')) {
      this.closeModal();
    }
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    this.message = null;
  }

  login() {
    this.userService.login(this.username, this.password).subscribe({
      next: (user: User) => {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.closeModal();

        if (user.role === 'Admin') {
          this.router.navigate(['/admin']);
        } else if (user.role === 'Student') {
          this.router.navigate(['/user']);
        } else {
          alert('Unknown role: ' + user.role);
        }
      },
      error: (err) => {
        this.message = 'Login failed';
        alert(this.message);
        console.error(err);
      }
    });
  }

  register() {
    const newUser: User = {
      userId: 0,
      fullName: this.fullName,
      username: this.username,
      password: this.password,
      regNo: this.regNo,
      email: this.email,
      role: this.role,
      rentals: []
    };

this.userService.register(newUser).subscribe({
      next: () => {
        alert('Registration successful!');
        this.toggleMode();
        this.clearForm();
      },
      error: (err) => {
        alert('Registration failed');
        console.error(err);
      }
    });
  }

  clearForm() {
    this.username = '';
    this.password = '';
    this.fullName = '';
    this.regNo = '';
    this.email = '';
    this.role = '';
  }
}
