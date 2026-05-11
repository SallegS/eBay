import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { supabase } from '../lib/supabaseClient';

const AuthContext = createContext(null);

function friendlyAuthError(error) {
  const raw = error?.message ?? '';
  const msg = String(raw).toLowerCase();
  if (
    msg.includes('rate limit') ||
    msg.includes('too many requests') ||
    msg.includes('email rate limit') ||
    msg.includes('over_email_send_rate_limit')
  ) {
    return new Error(
      'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.'
    );
  }
  if (
    msg.includes('invalid login') ||
    msg.includes('invalid_credentials') ||
    msg.includes('invalid_grant')
  ) {
    return new Error('Correo o contraseña incorrectos.');
  }
  if (msg.includes('network') || msg.includes('fetch')) {
    return new Error('Error de red. Comprueba tu conexión e inténtalo de nuevo.');
  }
  return error instanceof Error ? error : new Error(raw || 'Error de autenticación.');
}

async function fetchProfile(userId) {
  if (!userId) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();
  if (error) {
    return null;
  }
  return data;
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async (userId) => {
    const p = await fetchProfile(userId);
    setProfile(p);
    return p;
  }, []);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data: { session: s } }) => {
      if (!mounted) return;
      setSession(s);
      if (s?.user?.id) {
        fetchProfile(s.user.id).then((p) => {
          if (mounted) setProfile(p);
        });
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      if (s?.user?.id) {
        fetchProfile(s.user.id).then((p) => {
          if (mounted) setProfile(p);
        });
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) throw friendlyAuthError(error);
    return data;
  }, []);

  const signUp = useCallback(async ({ email, password, fullName, role }) => {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName.trim(), role },
      },
    });
    if (error) throw friendlyAuthError(error);
    const user = data.user;
    if (user?.id && data.session) {
      const { error: profileError } = await supabase.from('profiles').upsert(
        {
          id: user.id,
          full_name: fullName.trim(),
          role,
        },
        { onConflict: 'id' }
      );
      if (profileError) throw profileError;
      await refreshProfile(user.id);
    }
    return data;
  }, [refreshProfile]);

  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setProfile(null);
  }, []);

  const updateRole = useCallback(
    async (newRole) => {
      const uid = session?.user?.id;
      if (!uid) throw new Error('Debes iniciar sesión.');
      const { error } = await supabase
        .from('profiles')
        .update({ role: newRole })
        .eq('id', uid);
      if (error) throw error;
      await refreshProfile(uid);
    },
    [session, refreshProfile]
  );

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      loading,
      role: profile?.role ?? null,
      signIn,
      signUp,
      signOut,
      refreshProfile,
      updateRole,
    }),
    [
      session,
      profile,
      loading,
      signIn,
      signUp,
      signOut,
      refreshProfile,
      updateRole,
    ]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return ctx;
}
