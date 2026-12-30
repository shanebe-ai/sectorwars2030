import { pool } from '../db/connection';
import { verifyToken } from './jwt';

// Socket room auth.
//
// Sockets used to join whatever player room the client named, so anyone
// could listen in on another player's combat alerts, ship log and DMs.
// Now the client sends its JWT on connect, the server checks it, and the
// rooms come from the database: the caller's own player in that universe
// and that player's current sector. Whatever playerId or sector the
// client sends is ignored.

/**
 * Pull the token from a socket handshake (auth.token, or an
 * "Authorization: Bearer" header for non browser clients) and verify it.
 * Returns the user id, or null when the token is missing or invalid.
 */
export const authenticateSocketToken = (handshake: {
  auth?: Record<string, unknown>;
  headers?: Record<string, string | string[] | undefined>;
}): number | null => {
  let token: unknown = handshake.auth?.token;
  if (!token) {
    const header = handshake.headers?.authorization;
    const value = Array.isArray(header) ? header[0] : header;
    if (value && value.startsWith('Bearer ')) token = value.slice(7);
  }
  if (typeof token !== 'string' || !token) return null;
  const payload = verifyToken(token);
  return payload ? payload.userId : null;
};

export interface SocketRooms {
  playerId: number;
  universeRoom: string;
  sectorRoom: string;
  playerRoom: string;
}

/**
 * Work out which rooms a user may join in a universe. A user owns at most
 * one player per universe, so (user, universe) picks the player. Returns
 * null when the user has no player there.
 */
export const resolveSocketRooms = async (
  userId: number,
  universeId: unknown
): Promise<SocketRooms | null> => {
  const uid = Number(universeId);
  if (!Number.isSafeInteger(uid) || uid <= 0) return null;

  const result = await pool.query(
    `SELECT id, current_sector FROM players WHERE user_id = $1 AND universe_id = $2`,
    [userId, uid]
  );
  if (result.rows.length === 0) return null;

  const player = result.rows[0];
  return {
    playerId: player.id,
    universeRoom: `universe_${uid}`,
    sectorRoom: `universe_${uid}_sector_${player.current_sector || 1}`,
    playerRoom: `player_${player.id}`,
  };
};
