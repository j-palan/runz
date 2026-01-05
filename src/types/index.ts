export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

export interface Run {
  id: string;
  location: string;
  courtName: string;
  active: boolean;
  playerCount: number;
  maxPlayers: number;
}

export interface QueueEntry {
  id: string;
  runId: string;
  captain: User;
  createdAt: Date;
  locked: boolean;
  teamMembers: TeamMember[];
  maxSize: number;
}

export interface TeamMember {
  id: string;
  queueEntryId: string;
  user: User;
  joinedAt: Date;
}

export interface JoinRequest {
  id: string;
  queueEntryId: string;
  user: User;
  requestedAt: Date;
  status: 'pending' | 'accepted' | 'rejected';
}
