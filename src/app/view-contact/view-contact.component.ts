import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ContactService } from '../services/contact.service';
import { Contact } from '../models/contact.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-contact.component.html',
  styleUrl: './view-contact.component.scss'
})
export class ViewContactComponent implements OnInit {
  contact: Contact | undefined;
  route = inject(ActivatedRoute);
  router = inject(Router);
  contactService = inject(ContactService);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.contactService.getContacts().subscribe(contacts => {
      this.contact = contacts.find(c => c.id === id);
    });
  }

  goBackToContacts() {
    this.router.navigate(['/contact-list']);
  }
}
