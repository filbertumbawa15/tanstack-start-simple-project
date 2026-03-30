import { AuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import axios from 'axios';
import { JWT } from 'next-auth/jwt';
import { tokenCache } from './AxiosInstance'; // Pastikan path ini sesuai struktur folder Anda
import { is } from 'date-fns/locale';

// --- 1. LOGIC REFRESH TOKEN (TETAP SAMA) ---
async function refreshAccessToken(token: JWT): Promise<JWT> {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL2}/auth/refresh-token`,
      { refreshToken: token.refreshToken },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    const refreshedTokens = response.data;

    const newToken = {
      ...token,
      accessToken: refreshedTokens.accessToken,
      refreshToken: refreshedTokens.refreshToken ?? token.refreshToken,
      accessTokenExpires: refreshedTokens.accessTokenExpires,
      users: refreshedTokens.users ?? token.users,
      cabang_id: refreshedTokens.cabang_id ?? token.cabang_id,
      error: undefined
    };

    // ✅ Update cache setelah refresh berhasil
    if (typeof window !== 'undefined') {
      tokenCache.updateCache({
        accessToken: refreshedTokens.accessToken,
        refreshToken: refreshedTokens.refreshToken ?? token.refreshToken,
        expiresAt: refreshedTokens.accessTokenExpires
          ? new Date(refreshedTokens.accessTokenExpires).getTime()
          : 0
      });
    }

    return newToken;
  } catch (error) {
    console.error('❌ Error refreshing access token:', error);

    return {
      ...token,
      error: 'RefreshAccessTokenError'
    };
  }
}

// --- 2. KONFIGURASI UTAMA ---
export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
        deviceId: { label: 'Device ID', type: 'text' },
        isBiometricSupported: { label: 'Biometric Supported', type: 'text' },
        isQuickLogin: { label: 'Is Quick Login', type: 'text' },
        authResponse: { label: 'Auth Response', type: 'text' }
      },
      async authorize(credentials, req) {
        try {
          // =================================================================
          // ALUR 1: QUICK LOGIN (Passkeys / Biometrik Langsung)
          // =================================================================
          if (credentials?.isQuickLogin === 'true') {
            if (!credentials.deviceId || !credentials.authResponse) {
              throw new Error(JSON.stringify({ message: 'Data Quick Login tidak lengkap' }));
            }

            const response = await axios.post(
              `${process.env.NEXT_PUBLIC_BASE_URL2}/auth/quick-login-verify`,
              {
                deviceId: credentials.deviceId,
                authResponse: JSON.parse(credentials.authResponse)
              },
              {
                headers: { 'Content-Type': 'application/json' }
              }
            );

            // 🔥 KITA SAMAKAN POLA BACA DATANYA DENGAN ALUR 2 (LOGIN STANDAR)
            // Asumsi API NestJS Anda konsisten mengembalikan { statusCode: 200, users: {...}, accessToken: "..." }

            if (response.data && response.data.users) {
              console.log("Users data response", response.data.users);
              return {
                id: response.data.users.id,
                users: response.data.users,
                accessToken: response.data.accessToken,
                refreshToken: response.data.refreshToken,
                cabang_id: response.data.cabang_id,
                cabang: response.data.cabang,
                pelabuhan: response.data.pelabuhan,
                accessTokenExpires: response.data.accessTokenExpires
              };
            }

            console.error("🚨 Quick Login Response Tidak Sesuai:", response.data);
            throw new Error(JSON.stringify({ message: "Format data dari server tidak dikenali" }));
          }

          // =================================================================
          // ALUR 2: LOGIN STANDAR (Username + Password)
          // =================================================================
          // Pindahkan pengecekan username & password ke sini
          if (!credentials?.username || !credentials?.password) {
            throw new Error(JSON.stringify({ message: 'Username dan password wajib diisi' }));
          }

          // --- A. PERSIAPAN PAYLOAD (JSON) ---
          const payload = {
            username: credentials.username,
            password: credentials.password,
            deviceId: credentials.deviceId,
            isBiometricSupported: credentials?.isBiometricSupported,
          };

          // --- B. CALL BACKEND LOGIN ---
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BASE_URL2}/auth/login`,
            payload,
            {
              headers: { 'Content-Type': 'application/json' }
            }
          );

          // --- C. LOGIN SUKSES (200 OK) ---
          if (response.data) {
            return {
              id: response.data.users.id,
              users: response.data.users,
              accessToken: response.data.accessToken,
              refreshToken: response.data.refreshToken,
              cabang_id: response.data.cabang_id,
              cabang: response.data.cabang,
              pelabuhan: response.data.pelabuhan,
              accessTokenExpires: response.data.accessTokenExpires
            };
          }

          return null;

        } catch (error: any) {
          console.error('❌ Login Error:', error.response?.data || error.message);

          // --- D. HANDLE ERROR DARI BACKEND (401 DLL) ---
          if (error.response?.data) {
            const errorData = error.response.data;

            // 1. CEK REQUIRE BIOMETRIC (Untuk setup device baru)
            if (errorData.requireBiometric) {
              console.log("⚠️ Biometric required for this device.");
              // Lempar error sebagai JSON String agar Frontend bisa mem-parsingnya
              throw new Error(JSON.stringify(errorData));
            }

            // 2. CEK REQUIRE OTP (Legacy Code - Optional)
            if (errorData.requireOtp) {
              throw new Error(JSON.stringify(errorData));
            }

            // 3. ERROR BIASA (Password Salah, User Tidak Aktif, Quick Login Gagal)
            throw new Error(JSON.stringify({
              message: errorData.message || 'Login Gagal'
            }));
          }

          // --- E. ERROR KONEKSI / SERVER ---
          throw new Error(JSON.stringify({
            message: 'Gagal terhubung ke server. Coba lagi nanti.'
          }));
        }
      }
    })
  ],

  pages: {
    signIn: '/auth/signin',
    error: '/auth/error'
  },

  callbacks: {
    async jwt({ token, user, trigger }) {
      // ✅ 1. Initial sign in
      if (user) {
        const newToken = {
          ...token,
          accessToken: user.accessToken,
          refreshToken: user.refreshToken,
          accessTokenExpires: user.accessTokenExpires,
          users: user.users,
          cabang_id: user.cabang_id,
          error: undefined
        };

        if (typeof window !== 'undefined') {
          tokenCache.updateCache({
            accessToken: user.accessToken as string,
            refreshToken: user.refreshToken as string,
            expiresAt: user.accessTokenExpires
              ? new Date(user.accessTokenExpires).getTime()
              : 0
          });
        }

        return newToken;
      }

      // ✅ 2. Jika ada error, return null untuk trigger logout
      if (token.error) {
        console.error('⛔ Token has error, returning null to force logout');
        return null as any;
      }

      // ✅ 3. Check token expiry
      const expiresAt = token.accessTokenExpires
        ? new Date(token.accessTokenExpires as string).getTime()
        : 0;

      const bufferTime = 2 * 60 * 1000;
      const shouldRefresh = Date.now() > expiresAt - bufferTime;

      // ✅ 4. Token masih valid, update cache
      if (!shouldRefresh) {
        if (typeof window !== 'undefined') {
          tokenCache.updateCache({
            accessToken: token.accessToken as string,
            refreshToken: token.refreshToken as string,
            expiresAt: token.accessTokenExpires
              ? new Date(token.accessTokenExpires as string).getTime()
              : 0
          });
        }
        return token;
      }

      // ✅ 5. Refresh token
      const refreshedToken = await refreshAccessToken(token);

      // ✅ Check jika refresh gagal
      if (refreshedToken.error) {
        console.error('⛔ Refresh failed, returning null to force logout');
        return null as any;
      }

      return refreshedToken;
    },

    async session({ session, token }) {
      // ✅ Jika token null atau ada error, return session null
      if (!token || token.error) {
        console.error('⛔ Invalid token in session callback');
        return null as any;
      }

      if (token) {
        session.userId = token.id as string;
        session.token = token.accessToken as string;
        session.refreshToken = token.refreshToken as string;
        session.accessTokenExpires = token.accessTokenExpires as string;
        session.user = token.users as any;
        session.cabang_id = token.cabang_id as string;
        session.error = token.error as string | undefined;
      }

      return session;
    }
  },

  session: {
    strategy: 'jwt'
  },

  secret: process.env.NEXTAUTH_SECRET,

  debug: true,

  // ✅ Event handler untuk logout otomatis
  events: {
    async signOut() {
      if (typeof window !== 'undefined') {
        tokenCache.clearCache();
      }
    }
  }
};