import axiosClient from '../api/axiosClient';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { firebaseAuth } from '../firebase';

const ENV = process.env.REACT_APP_ENV;

export const loginService = async (email: string, password: string) => {
  // DEV → JSON Server
  if (ENV === 'dev') {
    const res = await axiosClient.get(`/users`, {
      params: { email, password },
    });

    if (!res.data.length) {
      throw new Error('Invalid credentials (JSON server)');
    }

    const user = res.data[0];

    return {
      email: user.email,
      name: user.firstName || user.email,
      photo: user.profilePhoto || '',
      phone: user.phone || '',
    };
  }

  // PROD → Firebase
  const firebaseResponse = await signInWithEmailAndPassword(
    firebaseAuth,
    email,
    password
  );

  const fbUser = firebaseResponse.user;

  return {
    email: fbUser.email ?? '',
    name: fbUser.displayName ?? fbUser.email ?? '',
    photo: fbUser.photoURL ?? '',
    phone: fbUser.phoneNumber ?? '',
  };
};
