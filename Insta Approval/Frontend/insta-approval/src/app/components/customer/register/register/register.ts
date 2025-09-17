import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../service/auth.service';
import { MatCardModule } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatButtonModule } from "@angular/material/button";

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
  imports: [
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    ReactiveFormsModule
  ]
})
export class RegisterComponent implements OnInit {

  registrationForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.registrationForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.maxLength(10)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      address: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      cibilScore: ['', Validators.required]
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  onSubmit(): void {
    if (this.registrationForm.valid) {
      const formValue = this.registrationForm.value;

      // Convert fields for backend
      const payload = {
        ...formValue,
        dateOfBirth: new Date(formValue.dateOfBirth).toISOString().split('T')[0], // yyyy-MM-dd
        cibilScore: Number(formValue.cibilScore)
      };

      this.authService.registerUser(this.registrationForm.value)
      .subscribe({
        next: (res) => {
          alert('Registration Successful!');
          console.log(res);
        },
        error: (err) => {
          alert('Registration Failed! Please try again.');
          console.error(err);
        }
      });
      
      // this.authService.registerUser(payload).subscribe({
      //   next: (res) => {
      //     console.log('✅ Registration successful', res);
      //     alert('Registration Successful!');
      //     this.router.navigate(['/login']);
      //   },
      //   error: (err) => {
      //     console.error('❌ Registration failed', err);
      //     alert('Registration Failed! ' + (err.error?.message || 'Please try again.'));
      //   }
      // });
    } else {
      alert('Please fill all required fields correctly.');
    }
  }
}
