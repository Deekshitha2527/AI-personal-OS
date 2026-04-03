import { createClient } from './client';
import { type AuthResponse, type AuthError, type User } from '@supabase/supabase-js';

export const authService = {
  /**
   * Signs up a new user with email and password.
   * Requirement #1: Successful signup shows message and switches tab.
   * Requirement #6: Enhanced logging for debugging.
   */
  async signUp(email: string, password: string): Promise<AuthResponse> {
    const supabase = createClient();
    console.log(`[AuthService] Attempting Signup for: ${email}`);

    try {
      const response = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      // Point 6: Debugging via console.table
      console.table({
        operation: 'signUp',
        email,
        hasError: !!response.error,
        errorCode: response.error?.status || 'success',
        errorMessage: response.error?.message || 'none',
        userId: response.data?.user?.id || 'none'
      });

      if (response.error) throw response.error;
      return response;
    } catch (error: any) {
      throw this.handleError(error);
    }
  },

  /**
   * Signs in a user with email and password.
   * Requirement #2: Correct error messages and console logging.
   */
  async signIn(email: string, password: string): Promise<AuthResponse> {
    const supabase = createClient();
    console.log(`[AuthService] Attempting Login for: ${email}`);
    
    try {
      const response = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      // Point 6: Debugging via console.table
      console.table({
        operation: 'signIn',
        email,
        hasError: !!response.error,
        errorCode: response.error?.status || 'success',
        errorMessage: response.error?.message || 'none',
        userId: response.data?.user?.id || 'none'
      });

      if (response.error) {
        throw response.error;
      }

      return response;
    } catch (error: any) {
      throw this.handleError(error);
    }
  },

  /**
   * Signs out the current user.
   */
  async signOut(): Promise<void> {
    const supabase = createClient();
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error: any) {
      console.error('[AuthService] Signout Error:', error);
      throw this.handleError(error);
    }
  },

  /**
   * Gets the currently authenticated user.
   */
  async getCurrentUser(): Promise<User | null> {
    const supabase = createClient();
    try {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) throw error;
      return user;
    } catch (error: any) {
      return null;
    }
  },

  /**
   * Resends the verification email for a given address.
   */
  async resendVerification(email: string): Promise<void> {
    const supabase = createClient();
    console.log(`[AuthService] Resending verification to: ${email}`);
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
      });

      if (error) throw error;
      console.log('[AuthService] Resent Successfully!');
    } catch (error: any) {
      console.error('[AuthService] Resend Error:', error);
      throw this.handleError(error);
    }
  },

  /**
   * Standardizes Supabase error messages into user-friendly strings.
   * Requirement #2 & #3: Granular error mapping.
   */
  handleError(error: any): Error {
    let message = 'An unexpected authentication error occurred.';
    const originalMessage = error.message?.toLowerCase() || "";

    // Granular Point 2: Specific hints
    if (originalMessage.includes('invalid login credentials') || originalMessage.includes('invalid_credentials')) {
      message = 'Invalid email or password. (Hint: Please check your password or "Sign Up" if you haven\'t yet).';
    } else if (originalMessage.includes('email not confirmed')) {
      message = 'Please check your email and click the confirmation link to activate your account.';
    } else if (originalMessage.includes('user already registered') || originalMessage.includes('user_already_exists')) {
      message = 'User already registered. Please sign in instead.';
    } else if (originalMessage.includes('too many attempts') || originalMessage.includes('too many requests')) {
      message = 'Too many attempts. Please try again in 5-10 minutes.';
    } else if (originalMessage.includes('user not found')) {
      message = 'User not found. Please sign up first.';
    } else if (originalMessage.includes('invalid email')) {
      message = 'Please enter a valid email address.';
    } else {
      message = error.message || message;
    }

    console.error(`[AuthService Handled Error] ${message}`);
    return new Error(message);
  }
};
