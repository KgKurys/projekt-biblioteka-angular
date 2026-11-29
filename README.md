# Biblioteka – projekt Angular

**Temat:** Biblioteka
**Skład grupy:** Grzegorz Kuryś, Łukasz Regliński

Aplikacja do obsługi biblioteki: katalog książek, czytelnicy oraz wypożyczenia i zwroty. Dane trzymane na json-server.

## Klasy i pola

- **Book** – `id: number`, `title: string`, `isbn: string`, `publishedDate: Date`, `pageCount: number`, `genres: string[]`, `author: Author`, `copies: BookCopy[]`
- **Author** – `firstName: string`, `lastName: string`, `birthDate: Date`
- **BookCopy** – `inventoryNumber: string`, `condition: string`
- **Reader** – `id: number`, `firstName: string`, `lastName: string`, `email: string`, `birthDate: Date`, `address: Address`
- **Address** – `street: string`, `city: string`, `postalCode: string`
- **Loan** – `id: number`, `bookId: number`, `inventoryNumber: string`, `readerId: number`, `loanDate: Date`, `dueDate: Date`, `returnDate: Date | null`

Dostępność egzemplarza nie jest zapisywana – egzemplarz jest wypożyczony, jeśli istnieje wypożyczenie z jego `inventoryNumber` i bez `returnDate`.

## Funkcjonalności

- dodawanie, edycja i usuwanie książek
- dodawanie, edycja i usuwanie czytelników
- sortowanie książek (tytuł, data wydania – rosnąco/malejąco)
- wyszukiwanie książek po tytule i autorze
- szczegóły książki (`/books/:id`)
- wypożyczanie i zwrot konkretnego egzemplarza książki
- lista wypożyczeń po terminie
- przedłużanie terminu zwrotu

## Architektura komponentów

Każdy formularz ma **rodzica** (mądry – jedyny połączony z serwisem) i **dwoje dzieci** (głupie – tylko pola i walidacja): formularz dodawania i formularz edycji.

- **AppComponent** – główny komponent aplikacji. Zawiera pasek nawigacji i `router-outlet`, w którym wyświetlają się pozostałe widoki.
- **NavbarComponent** – menu z linkami do książek, czytelników i wypożyczeń.
- **BookListComponent** (`/books`) – lista książek z wyszukiwaniem i sortowaniem. Bierze dane z `BookService`. Każdą książkę wyświetla w `BookCardComponent`, a sortowanie obsługuje `SortBarComponent`.
- **BookCardComponent** – karta jednej książki. Dostaje książkę od listy (`@Input book: Book`) i informuje listę o usunięciu (`@Output deleteBook: number` – id książki).
- **SortBarComponent** – przyciski sortowania. Przekazuje liście wybrany sposób sortowania (`@Output sortChange: string`).
- **BookDetailsComponent** (`/books/:id`) – szczegóły jednej książki: autor i egzemplarze. Bierze `id` z adresu i szuka książki w danych `BookService`.
- **BookFormPageComponent** (`/books/new`, `/books/:id/edit`) – rodzic formularzy książki, jedyny z nich połączony z `BookService`. Zależnie od adresu wyświetla jedno z dzieci i zapisuje to, co od niego dostanie.
  - **BookAddFormComponent** – formularz nowej książki. Nic nie dostaje od rodzica, oddaje nową książkę (`@Output add: Book`), a rodzic zapisuje ją przez `BookService` (`POST /books`).
  - **BookEditFormComponent** – formularz edycji. Dostaje książkę od rodzica (`@Input book: Book`), oddaje zmienioną (`@Output update: Book`), a rodzic zapisuje ją przez `BookService` (`PUT /books/:id`).
- **ReaderListComponent** (`/readers`) – lista czytelników z możliwością usuwania. Korzysta z `ReaderService`.
- **ReaderFormPageComponent** (`/readers/new`, `/readers/:id/edit`) – rodzic formularzy czytelnika, jedyny z nich połączony z `ReaderService`.
  - **ReaderAddFormComponent** – formularz nowego czytelnika (`@Output add: Reader`) → `POST /readers`.
  - **ReaderEditFormComponent** – formularz edycji (`@Input reader: Reader`, `@Output update: Reader`) → `PUT /readers/:id`.
- **LoanListComponent** (`/loans`) – lista wypożyczeń z przyciskiem zwrotu, wypożyczenia po terminie są wyróżnione. Zwrot ustawia `returnDate` przez `LoanService`.
- **LoanFormPageComponent** (`/loans/new`, `/loans/:id/edit`) – rodzic formularzy wypożyczenia, jedyny z nich połączony z serwisami.
  - **LoanAddFormComponent** – nowe wypożyczenie: wybór czytelnika, książki i dostępnego egzemplarza. Dostaje od rodzica tylko listy do wyboru (`@Input readers: Reader[]`, `@Input books: Book[]`), oddaje wypożyczenie (`@Output add: Loan`) → `POST /loans`.
  - **LoanEditFormComponent** – przedłużenie terminu zwrotu (`@Input loan: Loan`, `@Output update: Loan`) → `PATCH /loans/:id` z nowym `dueDate`.

## Komunikacja z API

Serwisy `BookService`, `ReaderService` i `LoanService` łączą się z json-server (`http://localhost:3000`).

- Każdy serwis pobiera swoją listę **raz** i trzyma ją w pamięci – wszystkie komponenty korzystają z tej samej kopii (np. szczegóły i edycja książki nie pobierają jej ponownie).
- Po dodaniu, edycji lub usunięciu wysyłane jest jedno zapytanie (`POST` / `PUT` / `DELETE`), a lista w pamięci jest poprawiana lokalnie, bez ponownego pobierania.
- Wyszukiwanie i sortowanie działają w przeglądarce, bez zapytań do serwera.
- Wypożyczenie to jeden `POST /loans`, zwrot to jeden `PATCH /loans/:id` z `returnDate`.
