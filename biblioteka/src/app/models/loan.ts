export interface Loan {
  id: number;
  bookId: number;
  inventoryNumber: string;
  readerId: number;
  loanDate: Date;
  dueDate: Date;
  returnDate: Date | null;
}
