import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Loan } from '../models/loan';

@Injectable({ providedIn: 'root' })
export class LoanService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/loans';
  private readonly _loans = signal<Loan[]>([]);
  readonly loans = this._loans.asReadonly();

  load(): void {
    throw new Error('Do zrobienia');
  }

  add(loan: Omit<Loan, 'id'>): Observable<Loan> {
    throw new Error('Do zrobienia');
  }

  returnLoan(id: number): Observable<Loan>{
    throw new Error('Do zrobienia');
  }
  
  extend(id:number, dueDate:string): Observable<Loan>{
    throw new Error('Do zrobienia')
  }

  isCopyAvailable(inventoryNumber: string): boolean {
    throw new Error("Do zrobienia")
  }

  hasActiveLoanForBook(bookId: number): boolean {
    throw new Error('Do Zrobienia')
  }

  hasActiveLoanForReader(readerId: number): boolean {
    throw new Error('Do Zrobienia')
  }


}
