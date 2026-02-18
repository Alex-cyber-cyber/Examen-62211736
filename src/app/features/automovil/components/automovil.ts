import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AutomovilServices, Automovil } from '../services/automovil.services';
import { FirebaseStorage } from "firebase/storage";
import { Firestore } from "firebase/firestore";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { firebaseConfig } from '../../../environment/environment';

@Component({
  selector: 'app-automovil',
  imports: [FormsModule, RouterLink],
  templateUrl: '../automovil.html',
  styleUrl: '../automovil.css',
})
export class AutomovilComponent {
  automovil: Automovil = new Automovil('', '', 0, '', '', 0, 0);

  registrarAutomovil() {
    const automovilService = new AutomovilServices();
    automovilService.registrarAutomovil(this.automovil);
  }

  editarAutomovil(id: string) {
    const automovilService = new AutomovilServices();
    automovilService.editarAutomovil(id, this.automovil);
  }

  eliminarAutomovil(id: string) {
    const automovilService = new AutomovilServices();
    automovilService.eliminarAutomovil(id);
  }
}