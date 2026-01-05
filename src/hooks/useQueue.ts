import { useState, useCallback } from 'react';
import { QueueEntry, User, JoinRequest } from '@/types';

// Mock current user
const mockCurrentUser: User = {
  id: 'user-1',
  name: 'Marcus Johnson',
  email: 'marcus@university.edu',
};

// Mock data for demo
const mockUsers: User[] = [
  mockCurrentUser,
  { id: 'user-2', name: 'DeShawn Williams', email: 'deshawn@university.edu' },
  { id: 'user-3', name: 'Tyler Chen', email: 'tyler@university.edu' },
  { id: 'user-4', name: 'Jamal Brown', email: 'jamal@university.edu' },
  { id: 'user-5', name: 'Chris Davis', email: 'chris@university.edu' },
  { id: 'user-6', name: 'Andre Thompson', email: 'andre@university.edu' },
];

export function useQueue(runId: string) {
  const [queue, setQueue] = useState<QueueEntry[]>([
    {
      id: 'q-1',
      runId,
      captain: mockUsers[1],
      createdAt: new Date(Date.now() - 1000 * 60 * 15),
      locked: true,
      maxSize: 4,
      teamMembers: [
        { id: 'tm-1', queueEntryId: 'q-1', user: mockUsers[1], joinedAt: new Date() },
        { id: 'tm-2', queueEntryId: 'q-1', user: mockUsers[2], joinedAt: new Date() },
        { id: 'tm-3', queueEntryId: 'q-1', user: mockUsers[3], joinedAt: new Date() },
        { id: 'tm-4', queueEntryId: 'q-1', user: mockUsers[4], joinedAt: new Date() },
      ],
    },
    {
      id: 'q-2',
      runId,
      captain: mockUsers[5],
      createdAt: new Date(Date.now() - 1000 * 60 * 8),
      locked: false,
      maxSize: 4,
      teamMembers: [
        { id: 'tm-5', queueEntryId: 'q-2', user: mockUsers[5], joinedAt: new Date() },
      ],
    },
  ]);

  const [joinRequests, setJoinRequests] = useState<JoinRequest[]>([]);
  const [userQueueEntry, setUserQueueEntry] = useState<QueueEntry | null>(null);

  const currentUser = mockCurrentUser;

  const claimNext = useCallback(() => {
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
    const newRequest: JoinRequest = {
      id: `jr-${Date.now()}`,
      queueEntryId,
      user: currentUser,
      requestedAt: new Date(),
      status: 'pending',
    };
    setJoinRequests((prev) => [...prev, newRequest]);
  }, [currentUser]);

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

  const pendingRequests = joinRequests.filter(
    (r) => r.queueEntryId === userQueueEntry?.id && r.status === 'pending'
  );

  return {
    queue,
    currentUser,
    userQueueEntry,
    pendingRequests,
    claimNext,
    leaveQueue,
    lockTeam,
    requestToJoin,
    acceptRequest,
    advanceQueue,
  };
}
