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

const hotelsCollectionRef = collection(db, "hotels");

class HotelDataService {
  addHotel = (newHotel) => {
    return addDoc(hotelsCollectionRef, newHotel);
  };

  updateHotel = (id, updatedHotel) => {
    const hotelDoc = doc(db, "hotels", id);
    return updateDoc(hotelDoc, updatedHotel);
  };

  deleteHotel = (id) => {
    const hotelDoc = doc(db, "hotels", id);
    return deleteDoc(hotelDoc);
  };

  getAllHotels = () => {
    return getDocs(hotelsCollectionRef);
  };

  getHotel = (id) => {
    const hotelDoc = doc(db, "hotels", id);
    return getDoc(hotelDoc);
  };
}

export default new HotelDataService();