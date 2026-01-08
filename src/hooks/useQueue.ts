import { useState, useCallback, useMemo, useEffect } from 'react';
import { QueueEntry, User, JoinRequest } from '@/types';
import { useAuth } from '@/contexts/AuthContext';

// Mock data for demo (other users in queue)
const mockUsers: User[] = [
  { id: 'user-2', name: 'DeShawn Williams', email: 'deshawn@university.edu' },
  { id: 'user-3', name: 'Tyler Chen', email: 'tyler@university.edu' },
  { id: 'user-4', name: 'Jamal Brown', email: 'jamal@university.edu' },
  { id: 'user-5', name: 'Chris Davis', email: 'chris@university.edu' },
  { id: 'user-6', name: 'Andre Thompson', email: 'andre@university.edu' },
  { id: 'user-7', name: 'Marcus Johnson', email: 'marcus@university.edu' },
  { id: 'user-8', name: 'Jordan Smith', email: 'jordan@university.edu' },
  { id: 'user-9', name: 'Alex Rodriguez', email: 'alex@university.edu' },
  { id: 'user-10', name: 'Sam Wilson', email: 'sam@university.edu' },
  { id: 'user-11', name: 'Mike Taylor', email: 'mike@university.edu' },
  { id: 'user-12', name: 'Kevin Lee', email: 'kevin@university.edu' },
];

// Generate initial queue data based on court ID
function getInitialQueueData(runId: string): QueueEntry[] {
  const now = Date.now();
  
  // Different queue data for different courts
  if (runId === 'pac-main-1') {
    return [
      {
        id: 'q-pac-main-1-1',
        runId,
        captain: mockUsers[0],
        createdAt: new Date(now - 1000 * 60 * 20),
        locked: true,
        maxSize: 4,
        teamMembers: [
          { id: 'tm-1', queueEntryId: 'q-pac-main-1-1', user: mockUsers[0], joinedAt: new Date(now - 1000 * 60 * 20) },
          { id: 'tm-2', queueEntryId: 'q-pac-main-1-1', user: mockUsers[1], joinedAt: new Date(now - 1000 * 60 * 18) },
          { id: 'tm-3', queueEntryId: 'q-pac-main-1-1', user: mockUsers[2], joinedAt: new Date(now - 1000 * 60 * 15) },
          { id: 'tm-4', queueEntryId: 'q-pac-main-1-1', user: mockUsers[3], joinedAt: new Date(now - 1000 * 60 * 12) },
        ],
      },
      {
        id: 'q-pac-main-1-2',
        runId,
        captain: mockUsers[4],
        createdAt: new Date(now - 1000 * 60 * 10),
        locked: false,
        maxSize: 4,
        teamMembers: [
          { id: 'tm-5', queueEntryId: 'q-pac-main-1-2', user: mockUsers[4], joinedAt: new Date(now - 1000 * 60 * 10) },
          { id: 'tm-6', queueEntryId: 'q-pac-main-1-2', user: mockUsers[5], joinedAt: new Date(now - 1000 * 60 * 8) },
        ],
      },
      {
        id: 'q-pac-main-1-3',
        runId,
        captain: mockUsers[6],
        createdAt: new Date(now - 1000 * 60 * 5),
        locked: false,
        maxSize: 4,
        teamMembers: [
          { id: 'tm-7', queueEntryId: 'q-pac-main-1-3', user: mockUsers[6], joinedAt: new Date(now - 1000 * 60 * 5) },
        ],
      },
    ];
  } else if (runId === 'pac-main-2') {
    return [
      {
        id: 'q-pac-main-2-1',
        runId,
        captain: mockUsers[1],
        createdAt: new Date(now - 1000 * 60 * 25),
        locked: true,
        maxSize: 4,
        teamMembers: [
          { id: 'tm-8', queueEntryId: 'q-pac-main-2-1', user: mockUsers[1], joinedAt: new Date(now - 1000 * 60 * 25) },
          { id: 'tm-9', queueEntryId: 'q-pac-main-2-1', user: mockUsers[2], joinedAt: new Date(now - 1000 * 60 * 22) },
          { id: 'tm-10', queueEntryId: 'q-pac-main-2-1', user: mockUsers[3], joinedAt: new Date(now - 1000 * 60 * 20) },
        ],
      },
      {
        id: 'q-pac-main-2-2',
        runId,
        captain: mockUsers[7],
        createdAt: new Date(now - 1000 * 60 * 12),
        locked: false,
        maxSize: 4,
        teamMembers: [
          { id: 'tm-11', queueEntryId: 'q-pac-main-2-2', user: mockUsers[7], joinedAt: new Date(now - 1000 * 60 * 12) },
          { id: 'tm-12', queueEntryId: 'q-pac-main-2-2', user: mockUsers[8], joinedAt: new Date(now - 1000 * 60 * 10) },
          { id: 'tm-13', queueEntryId: 'q-pac-main-2-2', user: mockUsers[9], joinedAt: new Date(now - 1000 * 60 * 8) },
        ],
      },
    ];
  } else if (runId === 'cif-gym-1') {
    return [
      {
        id: 'q-cif-gym-1-1',
        runId,
        captain: mockUsers[0],
        createdAt: new Date(now - 1000 * 60 * 30),
        locked: true,
        maxSize: 4,
        teamMembers: [
          { id: 'tm-14', queueEntryId: 'q-cif-gym-1-1', user: mockUsers[0], joinedAt: new Date(now - 1000 * 60 * 30) },
          { id: 'tm-15', queueEntryId: 'q-cif-gym-1-1', user: mockUsers[1], joinedAt: new Date(now - 1000 * 60 * 28) },
          { id: 'tm-16', queueEntryId: 'q-cif-gym-1-1', user: mockUsers[2], joinedAt: new Date(now - 1000 * 60 * 25) },
          { id: 'tm-17', queueEntryId: 'q-cif-gym-1-1', user: mockUsers[3], joinedAt: new Date(now - 1000 * 60 * 22) },
        ],
      },
      {
        id: 'q-cif-gym-1-2',
        runId,
        captain: mockUsers[4],
        createdAt: new Date(now - 1000 * 60 * 15),
        locked: false,
        maxSize: 4,
        teamMembers: [
          { id: 'tm-18', queueEntryId: 'q-cif-gym-1-2', user: mockUsers[4], joinedAt: new Date(now - 1000 * 60 * 15) },
          { id: 'tm-19', queueEntryId: 'q-cif-gym-1-2', user: mockUsers[5], joinedAt: new Date(now - 1000 * 60 * 12) },
        ],
      },
      {
        id: 'q-cif-gym-1-3',
        runId,
        captain: mockUsers[6],
        createdAt: new Date(now - 1000 * 60 * 8),
        locked: false,
        maxSize: 4,
        teamMembers: [
          { id: 'tm-20', queueEntryId: 'q-cif-gym-1-3', user: mockUsers[6], joinedAt: new Date(now - 1000 * 60 * 8) },
        ],
      },
      {
        id: 'q-cif-gym-1-4',
        runId,
        captain: mockUsers[7],
        createdAt: new Date(now - 1000 * 60 * 3),
        locked: false,
        maxSize: 4,
        teamMembers: [
          { id: 'tm-21', queueEntryId: 'q-cif-gym-1-4', user: mockUsers[7], joinedAt: new Date(now - 1000 * 60 * 3) },
        ],
      },
    ];
  } else if (runId === 'cif-gym-2') {
    return [
      {
        id: 'q-cif-gym-2-1',
        runId,
        captain: mockUsers[2],
        createdAt: new Date(now - 1000 * 60 * 18),
        locked: true,
        maxSize: 4,
        teamMembers: [
          { id: 'tm-22', queueEntryId: 'q-cif-gym-2-1', user: mockUsers[2], joinedAt: new Date(now - 1000 * 60 * 18) },
          { id: 'tm-23', queueEntryId: 'q-cif-gym-2-1', user: mockUsers[3], joinedAt: new Date(now - 1000 * 60 * 16) },
          { id: 'tm-24', queueEntryId: 'q-cif-gym-2-1', user: mockUsers[4], joinedAt: new Date(now - 1000 * 60 * 14) },
        ],
      },
      {
        id: 'q-cif-gym-2-2',
        runId,
        captain: mockUsers[8],
        createdAt: new Date(now - 1000 * 60 * 7),
        locked: false,
        maxSize: 4,
        teamMembers: [
          { id: 'tm-25', queueEntryId: 'q-cif-gym-2-2', user: mockUsers[8], joinedAt: new Date(now - 1000 * 60 * 7) },
        ],
      },
    ];
  } else if (runId === 'pac-side-1' || runId === 'pac-side-2') {
    return [
      {
        id: `q-${runId}-1`,
        runId,
        captain: mockUsers[9],
        createdAt: new Date(now - 1000 * 60 * 12),
        locked: false,
        maxSize: 4,
        teamMembers: [
          { id: `tm-${runId}-1`, queueEntryId: `q-${runId}-1`, user: mockUsers[9], joinedAt: new Date(now - 1000 * 60 * 12) },
          { id: `tm-${runId}-2`, queueEntryId: `q-${runId}-1`, user: mockUsers[10], joinedAt: new Date(now - 1000 * 60 * 10) },
        ],
      },
    ];
  } else if (runId === 'pac-side-4') {
    // Side Court 4 - team of 3 waiting for 1 more player, ready to start
    return [
      {
        id: 'q-pac-side-4-1',
        runId,
        captain: mockUsers[0], // DeShawn Williams
        createdAt: new Date(now - 1000 * 60 * 5),
        locked: false,
        maxSize: 4,
        teamMembers: [
          { id: 'tm-side4-1', queueEntryId: 'q-pac-side-4-1', user: mockUsers[0], joinedAt: new Date(now - 1000 * 60 * 5) },
          { id: 'tm-side4-2', queueEntryId: 'q-pac-side-4-1', user: mockUsers[1], joinedAt: new Date(now - 1000 * 60 * 4) },
          { id: 'tm-side4-3', queueEntryId: 'q-pac-side-4-1', user: mockUsers[2], joinedAt: new Date(now - 1000 * 60 * 3) },
        ],
      },
    ];
  }
  
  // Default: empty queue for other courts
  return [];
}

export function useQueue(runId: string) {
  const { user: currentUser } = useAuth();
  const initialQueue = useMemo(() => getInitialQueueData(runId), [runId]);
  const [queue, setQueue] = useState<QueueEntry[]>(initialQueue);

  const [joinRequests, setJoinRequests] = useState<JoinRequest[]>([]);
  const [userQueueEntry, setUserQueueEntry] = useState<QueueEntry | null>(null);

  // Reset queue when switching courts
  useEffect(() => {
    const newQueue = getInitialQueueData(runId);
    setQueue(newQueue);
    setUserQueueEntry(null);
    setJoinRequests([]);
  }, [runId]);

  const claimNext = useCallback(() => {
    if (!currentUser) return;
    const newEntry: QueueEntry = {
      id: `q-${Date.now()}`,
      runId,
      captain: currentUser,
      createdAt: new Date(),
      locked: false,
      maxSize: 4,
      teamMembers: [
        {
          id: `tm-${Date.now()}`,
          queueEntryId: `q-${Date.now()}`,
          user: currentUser,
          joinedAt: new Date(),
        },
      ],
    };
    setQueue((prev) => [...prev, newEntry]);
    setUserQueueEntry(newEntry);
  }, [runId, currentUser]);

  const leaveQueue = useCallback(() => {
    if (userQueueEntry) {
      setQueue((prev) => prev.filter((q) => q.id !== userQueueEntry.id));
      setUserQueueEntry(null);
    }
  }, [userQueueEntry]);

  const lockTeam = useCallback(() => {
    if (userQueueEntry) {
      setQueue((prev) =>
        prev.map((q) =>
          q.id === userQueueEntry.id ? { ...q, locked: true } : q
        )
      );
      setUserQueueEntry((prev) => (prev ? { ...prev, locked: true } : null));
    }
  }, [userQueueEntry]);

  const requestToJoin = useCallback((queueEntryId: string) => {
    if (!currentUser) return;
    const newRequest: JoinRequest = {
      id: `jr-${Date.now()}`,
      queueEntryId,
      user: currentUser,
      requestedAt: new Date(),
      status: 'pending',
    };
    setJoinRequests((prev) => [...prev, newRequest]);
  }, [currentUser]);

  // Direct join team (for teams that need 1 more player)
  const joinTeam = useCallback((queueEntryId: string) => {
    if (!currentUser) return;
    
    const targetEntry = queue.find(q => q.id === queueEntryId);
    if (!targetEntry || targetEntry.teamMembers.length >= targetEntry.maxSize) return;
    
    const newMember = {
      id: `tm-${Date.now()}`,
      queueEntryId,
      user: currentUser,
      joinedAt: new Date(),
    };

    setQueue((prev) =>
      prev.map((q) => {
        if (q.id === queueEntryId) {
          const updatedMembers = [...q.teamMembers, newMember];
          // Auto-lock if team is full
          const shouldLock = updatedMembers.length >= q.maxSize;
          return { ...q, teamMembers: updatedMembers, locked: shouldLock };
        }
        return q;
      })
    );

    // Set as user's queue entry
    const updatedEntry = {
      ...targetEntry,
      teamMembers: [...targetEntry.teamMembers, newMember],
      locked: targetEntry.teamMembers.length + 1 >= targetEntry.maxSize,
    };
    setUserQueueEntry(updatedEntry);
  }, [currentUser, queue]);

  const acceptRequest = useCallback((requestId: string) => {
    const request = joinRequests.find((r) => r.id === requestId);
    if (!request || !userQueueEntry) return;

    // Add member to team
    const newMember = {
      id: `tm-${Date.now()}`,
      queueEntryId: userQueueEntry.id,
      user: request.user,
      joinedAt: new Date(),
    };

    setQueue((prev) =>
      prev.map((q) =>
        q.id === userQueueEntry.id
          ? { ...q, teamMembers: [...q.teamMembers, newMember] }
          : q
      )
    );

    setUserQueueEntry((prev) =>
      prev ? { ...prev, teamMembers: [...prev.teamMembers, newMember] } : null
    );

    // Update request status
    setJoinRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, status: 'accepted' } : r
      )
    );
  }, [joinRequests, userQueueEntry]);

  const advanceQueue = useCallback(() => {
    setQueue((prev) => prev.slice(1));
  }, []);

  const endGame = useCallback(() => {
    // Remove the first team (currently playing) from the queue
    setQueue((prev) => {
      const newQueue = prev.slice(1);
      // If the user was on the team that just finished, clear their queue entry
      if (userQueueEntry && prev[0]?.id === userQueueEntry.id) {
        setUserQueueEntry(null);
      }
      return newQueue;
    });
  }, [userQueueEntry]);

  // Get the currently playing team (first locked team in queue)
  const currentPlayingTeam = queue.length > 0 && queue[0].locked ? queue[0] : null;
  
  // Check if current user is on the currently playing team
  const isOnPlayingTeam = currentPlayingTeam && currentUser
    ? currentPlayingTeam.teamMembers.some(member => member.user.id === currentUser.id)
    : false;

  const pendingRequests = joinRequests.filter(
    (r) => r.queueEntryId === userQueueEntry?.id && r.status === 'pending'
  );

  return {
    queue,
    currentUser,
    userQueueEntry,
    pendingRequests,
    currentPlayingTeam,
    isOnPlayingTeam,
    claimNext,
    leaveQueue,
    lockTeam,
    requestToJoin,
    joinTeam,
    acceptRequest,
    advanceQueue,
    endGame,
  };
}
