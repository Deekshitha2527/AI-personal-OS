"use client";

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { type User, type Session } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBypassed, setIsBypassed] = useState(false);
  
  const supabase = createClient();
  const router = useRouter();

  const refreshSession = useCallback(async () => {
    try {
      setIsLoading(true);

      const isDev = process.env.NODE_ENV === 'development';
      const hasBypass = typeof window !== 'undefined' && localStorage.getItem('dev_bypass') === 'true';
      const bypassEmail = typeof window !== 'undefined' ? localStorage.getItem('dev_bypass_email') || 'developer@ai.dash' : 'developer@ai.dash';

      // Strict Developer Bypass Check
      if (isDev && hasBypass) {
        console.log('[useAuth] Developer Bypass Active');
        setIsBypassed(true);
        setUser({ 
          id: 'dev-user-0000', 
          email: bypassEmail, 
          user_metadata: { full_name: bypassEmail.split('@')[0] } 
        } as any);
        setIsLoading(false);
        return;
      }

      // Safeguard: Clear bypass if somehow present in production
      if (!isDev && hasBypass) {
        localStorage.removeItem('dev_bypass');
      }

      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) throw error;
      
      setSession(session);
      setUser(session?.user ?? null);
    } catch (err: any) {
      console.error('Error refreshing session:', err.message);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    // Initial fetch
    refreshSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, currentSession) => {
        console.log(`[useAuth] Auth Event: ${event}`);

        // If bypassed, ignore oauth changes unless logout
        if (isBypassed && event !== 'SIGNED_OUT') return;

        setSession(currentSession);
        setUser(currentSession?.user ?? null);
        setIsLoading(false);

        if (event === 'SIGNED_IN') {
          router.refresh();
          router.push('/dashboard');
        }
        
        if (event === 'SIGNED_OUT') {
          console.log('[useAuth] User Signed Out');
          localStorage.removeItem('dev_bypass');
          // Clear bypass cookie
          document.cookie = "sb-temp-bypass=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
          setIsBypassed(false);
          router.push('/login');
          router.refresh();
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase, router, refreshSession, isBypassed]);

  const loginAsDeveloper = useCallback((emailOverride?: string) => {
    if (process.env.NODE_ENV !== 'development') return;
    console.log('[useAuth] Manually triggering Developer Bypass with Sync');
    
    const targetEmail = emailOverride || 'developer@ai.dash';
    
    // Set both storage and cookie for middleware sync
    localStorage.setItem('dev_bypass', 'true');
    localStorage.setItem('dev_bypass_email', targetEmail);
    document.cookie = "sb-temp-bypass=true; path=/; max-age=3600"; // 1 hour bypass
    
    setIsBypassed(true);
    setUser({ 
      id: 'dev-user-0000', 
      email: targetEmail, 
      user_metadata: { full_name: targetEmail.split('@')[0] } 
    } as any);
    setIsLoading(false);
    router.push('/dashboard');
  }, [router]);

  const signOut = useCallback(async () => {
    try {
      setIsLoading(true);
      
      // 1. Clear Supabase Session
      await supabase.auth.signOut();
      
      // 2. Clear Developer Bypass
      localStorage.removeItem('dev_bypass');
      localStorage.removeItem('dev_bypass_email');
      document.cookie = "sb-temp-bypass=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      
      // 3. Reset Local State
      setIsBypassed(false);
      setUser(null);
      setSession(null);
      
      // 4. Force Redirect & Refresh
      router.push('/login');
      router.refresh();
      
      toast.success("Signed out successfully");
    } catch (err: any) {
      console.error('[useAuth] Sign Out Error:', err.message);
      toast.error("Error signing out");
    } finally {
      setIsLoading(false);
    }
  }, [supabase, router]);

  return {
    user,
    session,
    isLoading,
    error,
    isAuthenticated: !!user || isBypassed,
    isBypassed,
    refreshSession,
    loginAsDeveloper,
    signOut,
  };
}
