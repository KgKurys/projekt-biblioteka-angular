import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book } from '../models/book';

@Injectable({ providedIn: 'root' })
export class BookService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/books';
  private readonly _books = signal<Book[]>([]);
  readonly books = this._books.asReadonly();

  load(): void {
    this.http.get<Book[]>(this.url).subscribe(books => this._books.set(books));
    
  };
    

  add(book: Omit<Book, 'id'>): Observable<Book> {
    throw new Error('Do zrobienia');
  }

  update(book: Book): Observable<Book> {
    throw new Error('Do zrobienia');
  }

  remove(id: number): Observable<void> {
    throw new Error('Do zrobienia');
  }
}
