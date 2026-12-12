import { Component, inject } from '@angular/core';
import { ReaderService } from '../../services/reader-service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-reader-list',
  styleUrl: './reader-list.css',
  templateUrl: './reader-list.html',
})
export class ReaderList {
  readerService = inject(ReaderService);

  constructor() {
    this.readerService.load();
  }

  onDelete(id: number) {
    if (!confirm("Czy na pewno chcesz usunąć czytelnika?")) {
      return;
    }

    this.readerService.remove(id).subscribe();
  }  
}
