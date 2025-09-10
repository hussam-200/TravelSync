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

const touristPlacesCollectionRef = collection(db, "touristPlaces");

class TouristPlaceDataService {
  addTouristPlace = (newTouristPlace) => {
    return addDoc(touristPlacesCollectionRef, newTouristPlace);
  };

  updateTouristPlace = (id, updatedTouristPlace) => {
    const touristPlaceDoc = doc(db, "touristPlaces", id);
    return updateDoc(touristPlaceDoc, updatedTouristPlace);
  };

  deleteTouristPlace = (id) => {
    const touristPlaceDoc = doc(db, "touristPlaces", id);
    return deleteDoc(touristPlaceDoc);
  };

  getAllTouristPlaces = () => {
    return getDocs(touristPlacesCollectionRef);
  };

  getTouristPlace = (id) => {
    const touristPlaceDoc = doc(db, "touristPlaces", id);
    return getDoc(touristPlaceDoc);
  };
}

export default new TouristPlaceDataService();