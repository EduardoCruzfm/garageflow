import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {

   constructor(private firestore: AngularFirestore) { }

  async addUser(user: any, coleccion: string) {
    try {

      const userDocRef = this.firestore.collection(coleccion).doc(user.id); 
      await userDocRef.set({ ...user });

      console.log('Usuario agregado exitosamente con ID:', user.id);
    } catch (error) {
      console.error('Error al agregar el usuario:', error);
    }
  }

  async agregarTurno(turno: any, coleccion: string) {
    try {
      // Generar un nuevo ID único para el turno usando createId()
      const turnoId = this.firestore.createId();
  
      // Asignar el ID generado al turno
      turno.id = turnoId;
  
      // Crear una referencia al documento usando el ID generado
      const turnoDocRef = this.firestore.collection(coleccion).doc(turnoId);
  
      // Guardar el documento en Firestore
      await turnoDocRef.set({ ...turno });
  
      console.log('Turno agregado exitosamente con ID:', turnoId);
    } catch (error) {
      console.error('Error al agregar el turno:', error);
    }
  }
  
  getUser(user: string){
    const collectionUser = this.firestore.collection(user);
    const observable = collectionUser.valueChanges();
    return observable;
  }

  updateUser(usuario: any, coleccion: string){
    const collectionUser = this.firestore.collection(coleccion);
    const documento = collectionUser.doc(usuario.id);
    documento.update({... usuario});
  }

  delete(usuario: any){
    const collectionUser = this.firestore.collection("usuarios");
    const documento = collectionUser.doc(usuario.id);
    documento.delete();
  }

  async getUserById(uid: string, coleccion: string): Promise<any> {
    try {
      const collectionUsuarios = this.firestore.collection(coleccion, ref => ref.where('id', '==', uid));
      // Ejecuta la consulta
      const querySnapshot = await collectionUsuarios.get().toPromise(); 
      
      if (querySnapshot && !querySnapshot.empty) {
        // Obtengo el primer documento que coincide
        const docSnap = querySnapshot.docs[0]; 
  
        // Obtengo los datos del documento 
        const data: any = docSnap.data();
  
        console.log('Usuario encontrado:', data['nombre']);
        return data; 
      } else {
        console.log('No se encontró el usuario con el UID proporcionado.');
        return null;
      }
    } catch (error) {
      console.error('Error obteniendo el usuario:', error);
      return null;
    }
  }
}
