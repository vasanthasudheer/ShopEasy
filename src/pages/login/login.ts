import { Component, inject } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
loginForm:FormGroup =
  new FormGroup({
    userame: new FormControl(''),
    password: new FormControl(''),
  }) ;
  http: HttpClient=inject(HttpClient);  
  onlogin() {
  const formValue = this.loginForm.value;
  this.http.post('https://localhost:7045/api/Login/login', formValue).subscribe({
    next: (response: any) => {
      if (response.success) {
        alert(response.message);
      } else {
        alert('Login failed: ' + response.message);
      }
    },
    error: () => {
      alert('Server error');
    }
  });
}

}
