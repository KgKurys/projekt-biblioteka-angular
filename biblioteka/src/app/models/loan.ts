export interface Loan {
  id: number;
  bookId: number;
  inventoryNumber: string;
  readerId: number;
  loanDate: string;
  dueDate: string;
  returnDate: string | null;
}
