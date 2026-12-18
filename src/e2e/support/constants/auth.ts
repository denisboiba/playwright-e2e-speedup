import path from 'path';

export const STORED_SESSION_USER = 'internal';
export const AUTH_STATE_FILE = path.resolve('playwright', '.auth', `${STORED_SESSION_USER}.json`);
