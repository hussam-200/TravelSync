import { db } from "../firebase";
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

const carsCollectionRef = collection(db, "cars");

class CarDataService {
  addCar = (newCar) => {
    return addDoc(carsCollectionRef, newCar);
  };

  updateCar = (id, updatedCar) => {
    const carDoc = doc(db, "cars", id);
    return updateDoc(carDoc, updatedCar);
  };

  deleteCar = (id) => {
    const carDoc = doc(db, "cars", id);
    return deleteDoc(carDoc);
  };

  getAllCars = () => {
    return getDocs(carsCollectionRef);
  };

  getCar = (id) => {
    const carDoc = doc(db, "cars", id);
    return getDoc(carDoc);
  };
}

export default new CarDataService();