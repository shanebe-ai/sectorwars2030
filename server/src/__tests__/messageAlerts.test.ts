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

import { sendMessage } from '../services/messageService';
import { emitPlayerEvent, emitUniverseEvent } from '../index';

describe('Message alerts', () => {
  let universeId: number;
  let senderId: number;
  let recipientId: number;

  beforeAll(async () => {
    await cleanupTestDb();
    universeId = await createTestUniverse();
    await createTestSector(universeId, 1);
    senderId = await createTestPlayerWithStats(await createTestUser(), universeId, 1, 2000, 10, 10, 100, 'Sender Corp');
    recipientId = await createTestPlayerWithStats(await createTestUser(), universeId, 1, 2000, 10, 10, 100, 'Recipient Corp');
  });

  beforeEach(() => jest.clearAllMocks());

  afterAll(async () => {
    await cleanupTestDb();
    await closeTestPool();
  });

  it("sends a direct message alert to the recipient's room only", async () => {
    await sendMessage({ senderId, recipientId, subject: 'Secret', body: 'meet at 42', messageType: 'DIRECT' });

    expect(emitUniverseEvent).not.toHaveBeenCalled();
    expect(emitPlayerEvent).toHaveBeenCalledTimes(1);
    expect(emitPlayerEvent).toHaveBeenCalledWith(
      recipientId,
      'new_message',
      expect.objectContaining({ recipientId, sender: 'Sender Corp', subject: 'Secret' })
    );
  });

  it('still sends broadcasts to the whole universe', async () => {
    await sendMessage({ senderId, subject: 'Hello', body: 'all hands', messageType: 'BROADCAST' });

    expect(emitPlayerEvent).not.toHaveBeenCalled();
    expect(emitUniverseEvent).toHaveBeenCalledWith(
      universeId,
      'new_broadcast',
      expect.objectContaining({ sender: 'Sender Corp', subject: 'Hello' })
    );
  });
});
