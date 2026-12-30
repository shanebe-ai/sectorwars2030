import {
  getTestPool,
  cleanupTestDb,
  createTestUser,
  createTestUniverse,
  createTestSector,
  createTestPlayerWithStats,
  closeTestPool,
} from './helpers/testDb';

const testPool = getTestPool();
jest.mock('../db/connection', () => {
  const actualModule = jest.requireActual('../db/connection');
  return {
    ...actualModule,
    pool: testPool,
    getClient: () => testPool.connect(),
    query: testPool.query.bind(testPool),
  };
});

jest.mock('../index', () => ({
  emitSectorEvent: jest.fn(),
  emitUniverseEvent: jest.fn(),
  emitPlayerEvent: jest.fn(),
}));

import { authenticateSocketToken, resolveSocketRooms } from '../utils/socketAuth';
import { generateToken } from '../utils/jwt';
import jwt from 'jsonwebtoken';

describe('Socket room auth', () => {
  let userId: number;
  let otherUserId: number;
  let universeId: number;
  let otherUniverseId: number;
  let playerId: number;
  let otherPlayerId: number;

  beforeAll(async () => {
    await cleanupTestDb();
    userId = await createTestUser();
    otherUserId = await createTestUser();
    universeId = await createTestUniverse();
    otherUniverseId = await createTestUniverse();
    for (const n of [1, 7, 12]) await createTestSector(universeId, n);
    playerId = await createTestPlayerWithStats(userId, universeId, 7);
    otherPlayerId = await createTestPlayerWithStats(otherUserId, universeId, 12);
  });

  afterAll(async () => {
    await cleanupTestDb();
    await closeTestPool();
  });

  const tokenFor = (uid: number, extra: Record<string, unknown> = {}) =>
    generateToken({ userId: uid, username: 'u', email: 'u@example.com', isAdmin: false, ...extra } as any);

  describe('authenticateSocketToken', () => {
    it('rejects a handshake with no token', () => {
      expect(authenticateSocketToken({ auth: {} })).toBeNull();
      expect(authenticateSocketToken({})).toBeNull();
    });

    it('rejects a token signed with another secret', () => {
      const forged = jwt.sign({ userId, username: 'u', email: 'e', isAdmin: true }, 'not-the-secret');
      expect(authenticateSocketToken({ auth: { token: forged } })).toBeNull();
    });

    it('rejects garbage and non string tokens', () => {
      expect(authenticateSocketToken({ auth: { token: 'abc' } })).toBeNull();
      expect(authenticateSocketToken({ auth: { token: 12345 } })).toBeNull();
    });

    it('accepts a valid token from auth or a Bearer header', () => {
      const token = tokenFor(userId);
      expect(authenticateSocketToken({ auth: { token } })).toBe(userId);
      expect(authenticateSocketToken({ headers: { authorization: `Bearer ${token}` } })).toBe(userId);
    });
  });

  describe('resolveSocketRooms', () => {
    it("gives the caller their own player's rooms and current sector", async () => {
      const rooms = await resolveSocketRooms(userId, universeId);
      expect(rooms).toEqual({
        playerId,
        universeRoom: `universe_${universeId}`,
        sectorRoom: `universe_${universeId}_sector_7`,
        playerRoom: `player_${playerId}`,
      });
    });

    it("never hands out another player's room", async () => {
      const rooms = await resolveSocketRooms(userId, universeId);
      expect(rooms!.playerRoom).not.toBe(`player_${otherPlayerId}`);
      expect(rooms!.sectorRoom).not.toBe(`universe_${universeId}_sector_12`);
    });

    it('ignores a playerId claim in the token and goes by the universe', async () => {
      // Even a token claiming the other player resolves to the caller's own
      // player, because rooms are looked up by user and universe.
      const userFromToken = authenticateSocketToken({ auth: { token: tokenFor(userId, { playerId: otherPlayerId }) } });
      const rooms = await resolveSocketRooms(userFromToken!, universeId);
      expect(rooms!.playerId).toBe(playerId);
    });

    it('returns nothing in a universe where the user has no player', async () => {
      expect(await resolveSocketRooms(userId, otherUniverseId)).toBeNull();
    });

    it('returns nothing for a bad universe id', async () => {
      expect(await resolveSocketRooms(userId, 'abc')).toBeNull();
      expect(await resolveSocketRooms(userId, -1)).toBeNull();
      expect(await resolveSocketRooms(userId, undefined)).toBeNull();
    });

    it('follows the player after a move', async () => {
      await testPool.query('UPDATE players SET current_sector = 1 WHERE id = $1', [playerId]);
      const rooms = await resolveSocketRooms(userId, universeId);
      expect(rooms!.sectorRoom).toBe(`universe_${universeId}_sector_1`);
    });
  });
});
