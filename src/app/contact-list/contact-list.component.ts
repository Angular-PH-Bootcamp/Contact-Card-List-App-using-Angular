import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { ContactService } from '../services/contact.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contact } from '../models/contact.model';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.scss',
})
export class ContactListComponent implements OnInit, OnDestroy {
  contacts: Contact[] = [];
  filteredContacts: Contact[] = [];
  searchTerm: string = '';
  contactService = inject(ContactService);
  router = inject(Router);
  private subscription!: Subscription;
  sortDirection: 'asc' | 'desc' = 'asc';
  favoritesOnly: boolean = false;
  route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.favoritesOnly = this.route.snapshot.data['favoritesOnly'] || false;
    this.subscription = this.contactService
      .getContacts()
      .subscribe((contacts: Contact[]) => {
        this.contacts = contacts;
        this.applySearch();
      });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  goToAddContact() {
    this.router.navigate(['/add-contact']);
  }

  onSearchChange() {
    this.applySearch();
  }

  applySearch() {
    const term = this.searchTerm.trim().toLowerCase();
    let filtered = this.contacts;
    if (this.favoritesOnly) {
      filtered = filtered.filter(contact => contact.favorite);
    }
    if (term) {
      filtered = filtered.filter(
        (contact) =>
          (contact.name && contact.name.toLowerCase().includes(term)) ||
          (contact.email && contact.email.toLowerCase().includes(term))
      );
    }
    this.filteredContacts = this.sortContacts(filtered);
  }

  sortContacts(contacts: Contact[]): Contact[] {
    return contacts.slice().sort((a, b) => {
      const nameA = (a.name || '').toLowerCase();
      const nameB = (b.name || '').toLowerCase();
      if (nameA < nameB) return this.sortDirection === 'asc' ? -1 : 1;
      if (nameA > nameB) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  toggleSortDirection() {
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    this.applySearch();
  }

  toggleFavorite(contact: Contact) {
    contact.favorite = !contact.favorite;
    this.contactService.updateContact(contact);
  }

  goToViewContact(contactId: string) {
    this.router.navigate(['/view-contact', contactId]);
  }

  goToEditContact(contactId: string) {
    this.router.navigate(['/edit-contact', contactId]);
  }

  goToDeleteContact(contactId: string) {
    if (confirm('Are you sure you want to delete this contact?')) {
      this.contactService.deleteContact(contactId);
    }
  }

  goToFavorites() {
    this.router.navigate(['/favorites']);
  }
}
