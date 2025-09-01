import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ContactService } from '../services/contact.service';
import { Contact } from '../models/contact.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-contact',
  templateUrl: './edit-contact.component.html',
  styleUrl: './edit-contact.component.scss',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class EditContactComponent implements OnInit {
  contactForm: FormGroup;
  contactId: string = '';
  route = inject(ActivatedRoute);
  fb = inject(FormBuilder);
  contactService = inject(ContactService);
  router = inject(Router);

  constructor() {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]]
    });
  }

  ngOnInit(): void {
    this.contactId = this.route.snapshot.paramMap.get('id') || '';
    this.contactService.getContacts().subscribe(contacts => {
      const contact = contacts.find(c => c.id === this.contactId);
      if (contact) {
        this.contactForm.patchValue(contact);
      }
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      const updatedContact: Contact = {
        id: this.contactId,
        name: this.contactForm.value.name || '',
        email: this.contactForm.value.email || '',
        phone: this.contactForm.value.phone || ''
      };
      this.contactService.updateContact(updatedContact);
      this.router.navigate(['/contact-list']);
    }
  }
}
