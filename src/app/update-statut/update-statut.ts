import { Component, EventEmitter, Input, OnChanges, OnInit, Output, output, SimpleChanges, } from '@angular/core';
import { Statut } from '../model/statut.model';
import { FormsModule } from '@angular/forms';
import { Auth } from '../services/authservice';
import { Router } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  selector: 'app-update-statut',
  imports: [FormsModule,],
  templateUrl: './update-statut.html',
  styles: ``
})
export class UpdateStatut implements OnInit, OnChanges {

  @Input() statut!: Statut;
  @Input() ajout!: boolean;

  @Output() statutUpdated = new EventEmitter<Statut>();

  localstatu: Statut = { idSat: 0, nomSat: '' };

  constructor(public auth: Auth, private router: Router) { }

  ngOnInit(): void {
    const loggedIn = this.auth.isloggedIn || localStorage.getItem('isloggedIn') === 'true';
    if (!loggedIn) {
      this.router.navigate(['/login']);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['statut'] && this.statut) {
      this.localstatu = { ...this.statut };
    }
  }

  savestatut() {
    this.statutUpdated.emit({ ...this.localstatu });
  }



}
