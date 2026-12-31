// Where the admin panel finds the API.
// 1. VITE_API_URL wins when it is set (for example in a local .env file).
// 2. Opened on the vite ports (dev, or the old http://37.27.80.77:5174 link):
//    the API is on port 3000 of the same host.
// 3. Anything else (https://admin.sectorwars2030.com behind nginx): same origin,
//    nginx passes /api and /socket.io through to the server.
// NOTE: Do NOT include /api here, it's added by individual fetch calls
const VITE_PORTS = ['5173', '5174', '5175', '5176'];

function getApiUrl(): string {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  if (typeof window === 'undefined') {
    return 'http://localhost:3000';
  }
  const { protocol, hostname, port, origin } = window.location;
  if (VITE_PORTS.includes(port)) {
    return `${protocol}//${hostname}:3000`;
  }
  return origin;
}

export const API_URL = getApiUrl();
