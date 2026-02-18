import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { firebaseConfig } from '../../../environment/environment';

import {
  getFirestore,
  Firestore,
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  CollectionReference
} from 'firebase/firestore';

export class Automovil {
  marca: string;
  modelo: string;
  anio: number;
  color: string;
  descripcion: string;
  precio: number;
  kilometraje: number;

  constructor(
    marca: string,
    modelo: string,
    anio: number,
    color: string,
    descripcion: string,
    precio: number,
    kilometraje: number
  ) {
    this.marca = marca;
    this.modelo = modelo;
    this.anio = anio;
    this.color = color;
    this.descripcion = descripcion;
    this.precio = precio;
    this.kilometraje = kilometraje;
  }
}

@Injectable({
  providedIn: 'root',
})
export class AutomovilServices {
  private firestore: Firestore;
  private automovilCollection: CollectionReference;

  constructor() {
    const app = initializeApp(firebaseConfig);
    this.firestore = getFirestore(app);
    this.automovilCollection = collection(this.firestore, 'automoviles');
  }

  registrarAutomovil(automovil: Automovil) {
    return addDoc(this.automovilCollection, { ...automovil });
  }

  editarAutomovil(id: string, automovil: Automovil) {
    const automovilDoc = doc(this.firestore, 'automoviles', id);
    return updateDoc(automovilDoc, { ...automovil });
  }

  eliminarAutomovil(id: string) {
    const automovilDoc = doc(this.firestore, 'automoviles', id);
    return deleteDoc(automovilDoc);
  }

  obtenerAutomoviles() {
    return getDocs(this.automovilCollection);
  }
}
