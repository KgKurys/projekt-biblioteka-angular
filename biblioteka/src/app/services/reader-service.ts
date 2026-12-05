import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Reader } from '../models/reader';

@Injectable({ providedIn: 'root' })
export class ReaderService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/readers';
  private readonly _readers = signal<Reader[]>([]);
  readonly readers = this._readers.asReadonly();

  load(): void {
    this.http.get<Reader[]>(this.url).subscribe(readers => this._readers.set(readers));
  }

  add(reader: Omit<Reader, 'id'>): Observable<Reader> {
    return this.http.post<Reader>(this.url, reader).pipe(
      tap(created => this._readers.update(list => [...list, created]))
    );
  }

  update(reader: Reader): Observable<Reader> {
    return this.http.put<Reader>(`${this.url}/${reader.id}`, reader).pipe(
      tap(updated => this._readers.update(list => list.map(r => r.id === updated.id ? updated : r)))
    );
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`).pipe(
      tap(() => this._readers.update(list => list.filter(r => r.id !== id)))
    );
  }
}
