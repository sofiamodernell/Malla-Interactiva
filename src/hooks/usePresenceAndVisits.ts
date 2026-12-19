import { useEffect, useState } from 'react';
import {
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
  collection,
  query,
  where,
  increment,
  getDoc,
  setDoc,
} from 'firebase/firestore';
import { signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut, User } from 'firebase/auth';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { generateSecureSessionId } from '../lib/storage';

export function usePresenceAndVisits() {
  const [user, setUser] = useState<User | null>(null);
  const [adminClickCount, setAdminClickCount] = useState(0);
  const [showLoginButton, setShowLoginButton] = useState(false);
  const [totalVisits, setTotalVisits] = useState<number | null>(null);
  const [liveUsers, setLiveUsers] = useState(0);

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (u) => setUser(u));
  }, []);

  useEffect(() => {
    if (!db) return;
    const storedSession = sessionStorage.getItem('presence_session_id');
    const sessionId =
      storedSession && /^[a-zA-Z0-9_-]{8,128}$/.test(storedSession)
        ? storedSession
        : generateSecureSessionId();
    sessionStorage.setItem('presence_session_id', sessionId);

    const incrementVisits = async () => {
      const countersRef = doc(db, 'stats', 'counters');
      try {
        const snap = await getDoc(countersRef);
        if (!snap.exists()) {
          await setDoc(countersRef, { totalVisits: 1 }, { merge: true });
        } else {
          await updateDoc(countersRef, { totalVisits: increment(1) });
        }
      } catch (err) {
        if (err instanceof Error && err.message.toLowerCase().includes('insufficient permissions')) {
          handleFirestoreError(err, OperationType.WRITE, 'stats/counters');
        }
        console.warn('Could not increment visits:', err);
      }
    };

    incrementVisits();

    const unsubscribeVisits = onSnapshot(
      doc(db, 'stats', 'counters'),
      (snap) => {
        if (snap.exists()) {
          setTotalVisits(snap.data().totalVisits);
        }
      },
      (error) => {
        if (error.message.toLowerCase().includes('insufficient permissions')) {
          handleFirestoreError(error, OperationType.GET, 'stats/counters');
        }
        console.warn('Visits snapshot failed:', error);
      }
    );

    const presenceRef = doc(db, 'presence', sessionId);
    const updatePresence = async () => {
      try {
        await setDoc(presenceRef, { lastSeen: serverTimestamp() });
      } catch (err) {
        if (err instanceof Error && err.message.toLowerCase().includes('insufficient permissions')) {
          handleFirestoreError(err, OperationType.WRITE, `presence/${sessionId}`);
        }
        console.warn('Presence update failed:', err);
      }
    };

    updatePresence();
    const interval = setInterval(updatePresence, 30000);

    const oneMinuteAgo = new Date(Date.now() - 60000);
    const qPresence = query(collection(db, 'presence'), where('lastSeen', '>=', oneMinuteAgo));

    const unsubscribePresence = onSnapshot(
      qPresence,
      (snap) => {
        const now = Date.now();
        const activeCount = snap.docs.filter((docSnap) => {
          const data = docSnap.data();
          if (!data.lastSeen) return false;
          const lastSeen = data.lastSeen.toDate?.()?.getTime() || 0;
          return now - lastSeen < 120000;
        }).length;
        setLiveUsers(activeCount || 1);
      },
      (error) => {
        if (error.message.toLowerCase().includes('insufficient permissions')) {
          handleFirestoreError(error, OperationType.LIST, 'presence');
        }
        console.warn('Presence snapshot failed:', error);
      }
    );

    return () => {
      clearInterval(interval);
      unsubscribeVisits();
      unsubscribePresence();
    };
  }, []);

  const handleTitleClick = () => {
    if (!auth) return;
    const nextCount = adminClickCount + 1;
    setAdminClickCount(nextCount);
    if (nextCount >= 5) {
      setShowLoginButton(true);
      setAdminClickCount(0);
    }
    setTimeout(() => {
      if (!auth?.currentUser) setShowLoginButton(false);
    }, 10000);
  };

  const handleLogin = async () => {
    if (!auth) return;
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  const handleLogout = () => {
    if (!auth) return;
    return signOut(auth);
  };

  return {
    user,
    showLoginButton,
    totalVisits,
    liveUsers,
    handleTitleClick,
    handleLogin,
    handleLogout,
  };
}
