export interface Author{
    firstName: string;
    lastName: string;
    birthDate: string;
}

export interface BookCopy{
    inventoryNumber: string; //ponieważ moze mieć tez litery, np pierwsza litera nazwiska autora
    condition: 'nowy' | 'dobry' | 'zniszczony';
}

export interface Book {
    id: number; 
    title: string; 
    isbn: string; 
    publishedDate: string; 
    pageCount: number; 
    genres: string[]; 
    author: Author; 
    copies: BookCopy[];
}
