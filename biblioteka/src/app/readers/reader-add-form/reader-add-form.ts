import { Component } from '@angular/core';
import { ReaderForm } from '../reader-form/reader-form';

@Component({
  imports: [ReaderForm],
  selector: 'app-reader-add-form',
  styleUrl: './reader-add-form.css',
  templateUrl: './reader-add-form.html',
})
export class ReaderAddForm {}
