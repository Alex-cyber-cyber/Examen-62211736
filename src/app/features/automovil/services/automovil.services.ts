import { FirebaseStorage } from "firebase/storage";
import { Firestore } from "firebase/firestore";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { Injectable } from '@angular/core';
import { firebaseConfig } from '../../../environment/environment';

@Injectable({
  providedIn: 'root'
})

export class Automovil { 
  marca: string;
  modelo: string;
  año: number;
  color: string;
  descripcion: string;
  precio: number;
  kilometraje: number;

  constructor(marca: string, modelo: string, año: number, color: string, descripcion: string, precio: number, kilometraje: number) {
    this.marca = marca;
    this.modelo = modelo;
    this.año = año;
    this.color = color;
    this.descripcion = descripcion;
    this.precio = precio;
    this.kilometraje = kilometraje;
  }
}

export class AutomovilServices {
  marca: string = '';
  modelo: string = '';
  año: number = 0;
  color: string = '';
  descripcion: string = ''
  precio: number = 0;
  kilometraje: number = 0;
 
  private firestore: Firestore;
  private storage: FirebaseStorage;
  private automovilCollection: any;

  constructor() {
    const app = initializeApp(firebaseConfig);
    this.firestore = getFirestore(app);
    this.storage = getStorage(app);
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
