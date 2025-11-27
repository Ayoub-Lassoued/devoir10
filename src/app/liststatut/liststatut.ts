import { Component, OnInit } from '@angular/core';
import { Statut } from '../model/statut.model';
import { TelephoneService } from '../services/telephoneservice';
import { UpdateStatut } from "../update-statut/update-statut";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-liststatut',
  imports: [UpdateStatut, CommonModule],
  templateUrl: './liststatut.html',
  styleUrl: './liststatut.css'
})
export class Liststatut implements OnInit {

  Statuts!: Statut[];
  updatedsat!: Statut;
  ajout = true;
  constructor(private telephoneService: TelephoneService) { }
  ngOnInit(): void {
    this.listeCategories();
  }
  listeCategories() {
    this.Statuts = this.telephoneService.listeCategories();
  }
  chargerstatut() {
    this.Statuts = this.telephoneService.listeCategories();
    this.resetForm();
  }

  trackByIdGenre(index: number, statut: Statut): number {
    return statut.idSat;
  }

  selectstatut(sat: Statut) {
    this.updatedsat = { ...sat };
    this.ajout = false;
  }
  StatutUpdated(updated: Statut) {
    if (this.ajout) {

      updated.idSat = this.Statuts.length > 0
        ? Math.max(...this.Statuts.map(s => s.idSat)) + 1
        : 1;


      this.telephoneService.ajouterstatut(updated);
    } else {
      this.telephoneService.updatestatut(updated);
    }

    this.resetForm();
  }
  resetForm() {
    this.updatedsat = { idSat: 0, nomSat: "" };
    this.ajout = true;
  }







}
