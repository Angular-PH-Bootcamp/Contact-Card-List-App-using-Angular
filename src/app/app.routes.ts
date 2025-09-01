import { Routes } from '@angular/router';
import { AddContactComponent } from './add-contact/add-contact.component';
import { ContactListComponent } from './contact-list/contact-list.component';
import { ViewContactComponent } from './view-contact/view-contact.component';
import { EditContactComponent } from './edit-contact/edit-contact.component'; 


export const routes: Routes = [
    { path: 'add-contact', component: AddContactComponent },
    { path: 'contact-list', component: ContactListComponent },
    { path: 'view-contact/:id', component: ViewContactComponent },
    { path: 'edit-contact/:id', component: EditContactComponent },
    { path: 'favorites', component: ContactListComponent, data: { favoritesOnly: true } },
    { path: '', redirectTo: '/contact-list', pathMatch: 'full' } 
];
