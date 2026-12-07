# Biblioteka - projekt Angular

Temat: Biblioteka
Skład grupy: Grzegorz Kuryś, Łukasz Regliński

Aplikacja dla bibliotekarza. Można w niej prowadzić katalog książek, listę czytelników i obsługiwać wypożyczenia. Dane trzymamy na json-server.

## Klasy i pola

- Book: `id: number`, `title: string`, `isbn: string`, `publishedDate: string`, `pageCount: number`, `genres: string[]`, `author: Author`, `copies: BookCopy[]`
- Author: `firstName: string`, `lastName: string`, `birthDate: string`
- BookCopy: `inventoryNumber: string`, `condition: 'nowy' | 'dobry' | 'zniszczony'`
- Reader: `id: number`, `firstName: string`, `lastName: string`, `email: string`, `birthDate: string`, `address: Address`
- Address: `street: string`, `city: string`, `postalCode: string`
- Loan: `id: number`, `bookId: number`, `inventoryNumber: string`, `readerId: number`, `loanDate: string`, `dueDate: string`, `returnDate: string | null`

Nie zapisujemy, czy egzemplarz jest dostępny. Sprawdzamy to po wypożyczeniach: jeśli jest wypożyczenie z danym `inventoryNumber` bez `returnDate`, to egzemplarz jest wypożyczony.

## Funkcjonalności

- dodawanie, edycja i usuwanie książek
- dodawanie, edycja i usuwanie czytelników
- sortowanie książek po tytule i dacie wydania (rosnąco i malejąco)
- wyszukiwanie książek po tytule i autorze
- szczegóły książki (`/books/:id`)
- wypożyczanie i zwrot konkretnego egzemplarza
- przedłużanie terminu zwrotu
- filtr pokazujący tylko wypożyczenia po terminie

## Architektura komponentów

Dzielimy komponenty na mądre i głupie. Mądre korzystają z serwisów i trzymają dane. Głupie tylko wyświetlają to, co dostaną przez `@Input`, i zgłaszają akcje przez `@Output`.

Przy formularzach dodawanie i edycja to osobne mądre komponenty, ale oba używają tego samego głupiego formularza z polami i walidacją. Dzięki temu nie powtarzamy kodu formularza.

### Ogólne

- AppComponent - menu z linkami (książki, czytelnicy, wypożyczenia) i `router-outlet`.

### Książki

- BookListComponent (`/books`), mądry - pobiera książki z `BookService`, filtruje je i sortuje. Przy każdej książce są przyciski Szczegóły, Edytuj i Usuń.
  - BookFilterBarComponent, głupi - pole wyszukiwania i przyciski sortowania. `@Output searchChange: string`, `@Output sortChange: { field: 'title' | 'publishedDate', dir: 'asc' | 'desc' }`
- BookDetailsComponent (`/books/:id`), mądry - pokazuje autora i egzemplarze książki razem z ich dostępnością.
- BookAddFormComponent (`/books/new`), mądry - pokazuje pusty BookFormComponent, a po zapisie wysyła `POST /books`.
- BookEditFormComponent (`/books/:id/edit`), mądry - bierze książkę po `id` z adresu, wstawia ją do BookFormComponent, a po zapisie wysyła `PUT /books/:id`.
- BookFormComponent, głupi - formularz książki używany przy dodawaniu i edycji. `@Input book?: Book`, `@Output save: Book`

### Czytelnicy

- ReaderListComponent (`/readers`), mądry - lista czytelników z `ReaderService`, przyciski Edytuj i Usuń.
- ReaderAddFormComponent (`/readers/new`), mądry - pusty ReaderFormComponent, po zapisie `POST /readers`.
- ReaderEditFormComponent (`/readers/:id/edit`), mądry - wstawia czytelnika do ReaderFormComponent, po zapisie `PUT /readers/:id`.
- ReaderFormComponent, głupi - formularz czytelnika używany przy dodawaniu i edycji. `@Input reader?: Reader`, `@Output save: Reader`

### Wypożyczenia

- LoanListComponent (`/loans`), mądry - lista wypożyczeń z `LoanService`. Ma przełącznik "tylko po terminie", wyróżnia wypożyczenia po terminie, a przy każdym są przyciski Zwrot i Przedłuż (z wyborem nowej daty).
- LoanAddFormComponent (`/loans/new`), mądry - przekazuje do LoanFormComponent czytelników i książki z dostępnymi egzemplarzami, a po zapisie wysyła `POST /loans`.
- LoanFormComponent, głupi - wybór czytelnika, książki i egzemplarza. `@Input readers: Reader[]`, `@Input books: Book[]`, `@Output save: Loan`

## Komunikacja z API

Serwisy `BookService`, `ReaderService` i `LoanService` łączą się z json-server 0.17 pod `http://localhost:3000`.

Żeby nie odpytywać serwera za często:

- każdy serwis pobiera swoją listę raz i trzyma ją w pamięci, a komponenty korzystają z tej kopii. Jeśli pamięć jest pusta, np. po odświeżeniu strony, serwis pobiera listę jeszcze raz,
- dodanie, edycja i usunięcie to jedno zapytanie (`POST`, `PUT`, `DELETE`). Potem poprawiamy listę w pamięci, zamiast pobierać wszystko od nowa,
- wyszukiwanie, sortowanie i filtr po terminie działają po stronie przeglądarki,
- wypożyczenie to `POST /loans`, a zwrot i przedłużenie to `PATCH /loans/:id`.

Daty są przechowywane jako tekst w formacie `RRRR-MM-DD`, tak samo jak w `db.json` i w polu `<input type="date">`. Nie da się też usunąć książki ani czytelnika, jeśli mają aktywne wypożyczenie.
