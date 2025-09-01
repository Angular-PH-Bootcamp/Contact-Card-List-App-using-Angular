import { Injectable } from '@angular/core';
import { Contact } from '../models/contact.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class ContactService {
  private contacts: Contact[] = [];
  private contactsSubject: BehaviorSubject<Contact[]>;
  private nextId = 1;

  constructor() {
    const stored = localStorage.getItem('contacts');
    this.contacts = stored ? JSON.parse(stored) : [];
  
    if (this.contacts.length > 0) {
      const maxId = Math.max(...this.contacts.map(c => Number(c.id)));
      this.nextId = maxId + 1;
    }
    this.contactsSubject = new BehaviorSubject<Contact[]>(this.contacts);
  }

  getContacts() {
    return this.contactsSubject.asObservable();
  }

  addContact(contact: Omit<Contact, 'id'>): void {
    const newContact = { ...contact, id: String(this.nextId++), favorite: contact.favorite ?? false };
    this.contacts.push(newContact);
    localStorage.setItem('contacts', JSON.stringify(this.contacts));
    this.contactsSubject.next(this.contacts);
    console.log('Contact added:', newContact);
  }

  updateContact(updated: Contact): void {
    const index = this.contacts.findIndex(c => c.id === updated.id);
    if (index > -1) this.contacts[index] = updated;
    localStorage.setItem('contacts', JSON.stringify(this.contacts));
    this.contactsSubject.next(this.contacts);
  }

  deleteContact(id: string): void {
    this.contacts = this.contacts.filter(c => c.id !== id);
    localStorage.setItem('contacts', JSON.stringify(this.contacts));
    this.contactsSubject.next(this.contacts);
  }
}
