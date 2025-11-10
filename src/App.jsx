import React, { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './config/firebase';
import { userProfilePath } from './utils/firestore';

// Component imports
import LoadingScreen from './components/common/LoadingScreen';
import NavBar from './components/common/NavBar';
import AppTabs from './components/layout/AppTabs';
import LoginScreen from './features/auth/LoginScreen';
import OvernightTenantView from './features/overnight/OvernightTenantView';
import OvernightManagerView from './features/overnight/OvernightManagerView';
import DayVisitorView from './features/dayvisitor/DayVisitorView';
import ReceptionDashboard from './features/reception/ReceptionDashboard';

export default function App() {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('overnight');

  useEffect(() => {
    if (!auth) return;

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        
        const profileRef = doc(db, userProfilePath(currentUser.uid));
        const profileSnap = await getDoc(profileRef);
        
        if (profileSnap.exists()) {
          setUserProfile(profileSnap.data());
        }
        setLoading(false);
      } else {
        setUser(null);
        setUserProfile(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return <LoginScreen />;
  }

  if (!userProfile) {
    return <LoadingScreen message="Loading your profile..." />;
  }

  if (userProfile.role === 'security') {
    return (
      <div className="antialiased font-inter bg-gray-50 min-h-screen">
        <NavBar user={user} userProfile={userProfile} />
        <ReceptionDashboard user={user} />
      </div>
    );
  }

  return (
    <div className="antialiased font-inter bg-gray-50 min-h-screen">
      <NavBar user={user} userProfile={userProfile} />
      <main className="p-4 md:p-8 max-w-7xl mx-auto">
        <AppTabs 
          currentView={currentView} 
          setCurrentView={setCurrentView} 
          userRole={userProfile.role} 
        />
        <div className="mt-6">
          {currentView === 'overnight' && (
            userProfile.role === 'tenant' 
              ? <OvernightTenantView user={user} userProfile={userProfile} /> 
              : <OvernightManagerView user={user} />
          )}
          {currentView === 'day_visitor' && <DayVisitorView user={user} userProfile={userProfile} />}
        </div>
      </main>
    </div>
  );
}