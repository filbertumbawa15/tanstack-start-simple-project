import 'next-auth';

declare module 'next-auth' {
  interface User {
    accessToken?: string;
    refreshToken?: string;
    username?: string;
    twoFASecret?: string;
    accessTokenExpires?: string;
    cabang_id?: string;
    expiresAt?: number;
    users: {};
  }

  interface Session {
    id?: string;
    token?: string;
    userId?: string;
    accessToken?: string;
    refreshToken?: string; // Tambahkan refreshToken di sini
    error?: string;
    twoFASecret?: string;
    accessTokenExpires?: string;
    cabang_id?: string;
    user: {
      id?: string;
      username?: string;
      kodemarketing?: string;
      role_id?: string[];
      cabang_id?: string;
      namacabang?: string;
      statusmarketing?: string;
      memo?: string;
    };
  }
}

interface Token {
  accessToken: string;
  refreshToken: string;
  accessTokenExpires?: string;
  twoFASecret?: string;
  username?: string;
}
