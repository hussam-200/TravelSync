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

const flightsCollectionRef = collection(db, "flights");

class FlightDataService {
  addFlight = (newFlight) => {
    return addDoc(flightsCollectionRef, newFlight);
  };

  updateFlight = (id, updatedFlight) => {
    const flightDoc = doc(db, "flights", id);
    return updateDoc(flightDoc, updatedFlight);
  };

  deleteFlight = (id) => {
    const flightDoc = doc(db, "flights", id);
    return deleteDoc(flightDoc);
  };

  getAllFlights = () => {
    return getDocs(flightsCollectionRef);
  };

  getFlight = (id) => {
    const flightDoc = doc(db, "flights", id);
    return getDoc(flightDoc);
  };
}

export default new FlightDataService();