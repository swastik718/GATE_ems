import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import { ROLES } from '../utils/constants';

// Register User
export const registerUser = async (email, password, name, role, department = '') => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Update Firebase Profile
    await updateProfile(user, { displayName: name });

    // Store in Firestore
    const userData = {
      uid: user.uid,
      name,
      email,
      role: role || ROLES.STUDENT,
      department,
      createdAt: new Date().toISOString(),
      status: 'active' // Organizers automatically approved for testing
    };

    await setDoc(doc(db, 'users', user.uid), userData);
    
    return { user, userData };
  } catch (error) {
    throw error;
  }
};

// Login user
export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

// Logout User
export const logoutUser = async () => {
  return signOut(auth);
};

// Reset Password
export const resetPassword = async (email) => {
  return sendPasswordResetEmail(auth, email);
};
