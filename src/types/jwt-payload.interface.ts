export interface JwtPayload {
  sub: number; // User ID
  email: string;
  type: 'admin' | 'master_admin' | 'user' | 'member';
  adminId?: number; // For users, to track which admin they belong to
  iat?: number; // Issued at
  exp?: number; // Expiration time
}
