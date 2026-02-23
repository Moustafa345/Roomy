interface AuthState {
    userName: string | null;
    userId: string | null;
    isSignedIn: boolean;
}

type AuthContext = {
    userName: string | null;
    userId: string | null;
    isSignedIn: boolean;
    refreshAuth: () => Promise<boolean>;
    signIn: () => Promise<boolean>;
    signOut: () => Promise<boolean>;

}