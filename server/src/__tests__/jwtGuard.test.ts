// The server must refuse to start without JWT_SECRET instead of falling
// back to a guessable default.
describe('JWT secret guard', () => {
  const original = process.env.JWT_SECRET;

  afterEach(() => {
    process.env.JWT_SECRET = original;
    jest.resetModules();
  });

  it('throws at load when JWT_SECRET is empty', () => {
    jest.resetModules();
    // dotenv never overrides a variable that is already set, so an empty
    // value here stays empty even with a server/.env present.
    process.env.JWT_SECRET = '';
    expect(() => {
      jest.isolateModules(() => {
        require('../utils/jwt');
      });
    }).toThrow(/JWT_SECRET is not set/);
  });

  it('signs and verifies tokens when JWT_SECRET is set', () => {
    jest.resetModules();
    process.env.JWT_SECRET = 'a-test-secret-that-is-long-enough';
    jest.isolateModules(() => {
      const { generateToken, verifyToken } = require('../utils/jwt');
      const token = generateToken({ userId: 5, username: 'x', email: 'x@example.com', isAdmin: false });
      expect(verifyToken(token)?.userId).toBe(5);
    });
  });
});
