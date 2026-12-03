import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Reader } from '../models/reader';

@Injectable({ providedIn: 'root' })
export class ReaderService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/readers';
  private readonly _readers = signal<Reader[]>([]);
  readonly readers = this._readers.asReadonly();

  load(): void {
    throw new Error('Do zrobienia');
  }

  add(reader: Omit<Reader, 'id'>): Observable<Reader> {
    throw new Error('Do zrobienia');
  }

  update(reader: Reader): Observable<Reader> {
    throw new Error('Do zrobienia');
  }

  remove(id: number): Observable<void> {
    throw new Error('Do zrobienia');
  }
}
