import React, { useState, useEffect } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { logout } from '../services/auth';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      alert('Logged out successfully!');
      window.location.href = '/login'; // Redirect to login page after logout
    } catch (error) {
      console.error('Error logging out:', error.message);
      alert('Failed to log out: ' + error.message);
    }
  };

  if (loading) {
    return <div className="container mx-auto p-4 text-center">Loading profile...</div>;
  }

  if (!user) {
    return (
      <div className="container mx-auto p-4 text-center">
        <p>You are not logged in. Please <a href="/login" className="text-blue-600 hover:underline">login</a> to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center my-6">My Profile</h2>
      <div className="grid grid-cols-1 gap-4">
        <div className="border p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Personal Information</h3>
          <p><strong>Email:</strong> {user.email}</p>
          {/* You can add more user details here if they are stored in Firebase or a linked database */}
          <button onClick={handleLogout} className="bg-red-600 text-white p-2 rounded mt-4">Logout</button>
        </div>
        {/* Password change functionality would typically be handled via Firebase's password reset flow, not directly here */}
      </div>
    </div>
  );
};

export default Profile;
