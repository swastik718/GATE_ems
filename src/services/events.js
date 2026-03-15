import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDoc, 
  getDocs, 
  query, 
  where,
  orderBy
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase/config';
import { EVENT_STATUS } from '../utils/constants';

// Upload Event Poster
export const uploadEventPoster = async (file, eventId) => {
  if (!file) return null;
  const storageRef = ref(storage, `event-posters/${eventId}_${file.name}`);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
};

// Create Event
export const createEvent = async (eventData, posterFile) => {
  try {
    const eventRef = await addDoc(collection(db, 'events'), {
      ...eventData,
      status: EVENT_STATUS.UPCOMING,
      participantsCount: 0,
      createdAt: new Date().toISOString()
    });

    if (posterFile) {
      const posterUrl = await uploadEventPoster(posterFile, eventRef.id);
      await updateDoc(eventRef, { posterUrl });
    }

    return eventRef.id;
  } catch (error) {
    throw error;
  }
};

// Get All Events
export const getAllEvents = async () => {
  try {
    const q = query(collection(db, 'events'), orderBy('date', 'asc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    throw error;
  }
};

// Get Events by Organizer
export const getOrganizerEvents = async (organizerId) => {
  try {
    const q = query(collection(db, 'events'), where('organizerId', '==', organizerId));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    throw error;
  }
};

// Get Single Event
export const getEventDetails = async (eventId) => {
  try {
    const eventDoc = await getDoc(doc(db, 'events', eventId));
    if (eventDoc.exists()) {
      return { id: eventDoc.id, ...eventDoc.data() };
    }
    return null;
  } catch (error) {
    throw error;
  }
};

// Update Event
export const updateEventDetails = async (eventId, updates, posterFile) => {
  try {
    const eventRef = doc(db, 'events', eventId);
    
    let posterUrl = updates.posterUrl;
    if (posterFile) {
      posterUrl = await uploadEventPoster(posterFile, eventId);
    }

    await updateDoc(eventRef, {
      ...updates,
      ...(posterUrl && { posterUrl }),
      updatedAt: new Date().toISOString()
    });
    
    return true;
  } catch (error) {
    throw error;
  }
};

// Delete Event
export const deleteEvent = async (eventId) => {
  try {
    await deleteDoc(doc(db, 'events', eventId));
    return true;
  } catch (error) {
    throw error;
  }
};

// Register for Event
export const registerForEvent = async (eventId, userId, userDetails) => {
  try {
    // Check if already registered
    const q = query(
      collection(db, 'registrations'), 
      where('eventId', '==', eventId),
      where('userId', '==', userId)
    );
    const existing = await getDocs(q);
    if (!existing.empty) {
      throw new Error('Already registered for this event');
    }

    const registrationData = {
      eventId,
      userId,
      ...userDetails,
      attended: false,
      registeredAt: new Date().toISOString(),
      qrCode: `${eventId}_${userId}` // Simple deterministic QR code content
    };

    await addDoc(collection(db, 'registrations'), registrationData);
    
    // Update participant count
    const eventDetails = await getEventDetails(eventId);
    if (eventDetails) {
      await updateDoc(doc(db, 'events', eventId), {
        participantsCount: (eventDetails.participantsCount || 0) + 1
      });
    }

    return registrationData;
  } catch (error) {
    throw error;
  }
};

// Get User Registrations
export const getUserRegistrations = async (userId) => {
  try {
    const q = query(collection(db, 'registrations'), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    throw error;
  }
};

// Get Event Participants
export const getEventParticipants = async (eventId) => {
  try {
    const q = query(collection(db, 'registrations'), where('eventId', '==', eventId));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    throw error;
  }
};

// Mark Attendance (Scan QR)
export const markAttendance = async (registrationId) => {
  try {
    const regRef = doc(db, 'registrations', registrationId);
    const regDoc = await getDoc(regRef);
    
    if (!regDoc.exists()) {
      throw new Error('Registration not found');
    }
    
    if (regDoc.data().attended) {
      throw new Error('Participant already marked as attended');
    }

    await updateDoc(regRef, {
      attended: true,
      attendedAt: new Date().toISOString()
    });
    
    return true;
  } catch (error) {
    throw error;
  }
};

// Mark Attendance by QR String
export const markAttendanceByQR = async (qrString) => {
  try {
    const q = query(collection(db, 'registrations'), where('qrCode', '==', qrString));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      throw new Error('Invalid Ticket: QR Code not found in registrations');
    }
    
    const regDoc = querySnapshot.docs[0];
    
    if (regDoc.data().attended) {
      throw new Error('Participant already marked as attended');
    }

    await updateDoc(regDoc.ref, {
      attended: true,
      attendedAt: new Date().toISOString()
    });
    
    return {
      success: true,
      registration: { id: regDoc.id, ...regDoc.data() }
    };
  } catch (error) {
    throw error;
  }
};
