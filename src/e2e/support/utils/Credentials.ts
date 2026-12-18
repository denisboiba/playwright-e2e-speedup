export function getUserCredentials(userType: string) {
  const username = userType === 'internal' ? process.env['AUSER'] : process.env['SUSER'];
  const password = userType === 'internal' ? process.env['APWD'] : process.env['SPWD'];

  if (!username || !password) {
    throw new Error(`Credentials for ${userType} are missing in .env file!`);
  }

  return { username, password };
}
