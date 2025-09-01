import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactService } from '../services/contact.service';
import { ReactiveFormsModule } from '@angular/forms';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


@Component({
  selector: 'app-add-contact',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-contact.component.html',
  styleUrl: './add-contact.component.scss'
})

export class AddContactComponent {
  fb = inject(FormBuilder);
  contactService = inject(ContactService);
  successMessage = '';
  router = inject(Router);
  contactForm: FormGroup;

  constructor() {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', Validators.email],
      phone: ['', Validators.pattern(/^\d{11}$/)]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.contactService.addContact(this.contactForm.value);
      console.log('Contact added:', this.contactForm.value);
      this.successMessage = 'Contact information successfully added!';
      this.contactForm.reset();
    }
  }

  goToContactList() {
    this.router.navigate(['/contact-list']);
  }
}
