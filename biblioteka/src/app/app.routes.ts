import { Routes } from '@angular/router';
import { BookList } from './books/book-list/book-list';
import { BookAddForm } from './books/book-add-form/book-add-form';
import { BookDetails } from './books/book-details/book-details';
import { BookEditForm } from './books/book-edit-form/book-edit-form';
import { LoanAddForm } from './loans/loan-add-form/loan-add-form';
import { LoanList } from './loans/loan-list/loan-list';
import { ReaderAddForm } from './readers/reader-add-form/reader-add-form';
import { ReaderEditForm } from './readers/reader-edit-form/reader-edit-form';
import { ReaderList } from './readers/reader-list/reader-list';

export const routes: Routes = [
        {path: '', redirectTo: 'books', pathMatch: 'full'},
        {path: 'books/new', component: BookAddForm},
        {path: 'books/:id', component: BookDetails},
        {path: 'books/:id/edit', component: BookEditForm},
        {path: 'books', component: BookList},

        {path: 'loans/new', component: LoanAddForm},
        {path: 'loans', component: LoanList},

        {path: 'readers/new', component: ReaderAddForm},
        {path: 'readers/:id/edit', component: ReaderEditForm},
        {path: 'readers', component: ReaderList},
];
