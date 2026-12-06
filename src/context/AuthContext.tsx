import { authService } from "@/services/authService";
import { User } from "@/types/auth.types";
import { decodeToken } from "@/utils/decodeToken";
import { onboardingStorage } from "@/utils/onboardingStorage";
import { tokenStorage } from "@/utils/tokenStorage";
import { createContext, useContext, useEffect, useState } from "react";
import { useAppModal } from "./ModalContext";

export const AuthContext = createContext<{
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (patch: Partial<User>) => void;
  register: (email: string, password: string, name?: string) => Promise<void>;
}>({
  user: null,
  token: null,
  isLoading: false,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
  updateUser: () => {},
  register: async () => {},
});
const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { showError } = useAppModal();
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const register = async (email: string, password: string, name?: string) => {
    setIsLoading(true);
    try {
      const data = await authService.register({ name, email, password });
      await tokenStorage.saveToken(data.access_token);
      setUser(data.user);
      setToken(data.access_token);
      setIsAuthenticated(true);
    } catch (err) {
      console.log(err, "Register not working");
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (token: string, user: User) => {
    setIsLoading(true);
    try {
      await tokenStorage.saveToken(token);
      setUser(user);
      setToken(token);
      setIsAuthenticated(true);
    } catch (err) {
      console.log(err, "Login not working");
      showError(err, "Couldn't save your session");
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    if (user?.id) await onboardingStorage.clear(user.id);
    await tokenStorage.deleteToken();
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
  };

  const updateUser = (patch: Partial<User>) => {
    setUser((current) => (current ? { ...current, ...patch } : current));
  };

  useEffect(()=>{

    const bootstrapAuth = async () => {
        try {
            setIsLoading(true)
            const token = await tokenStorage.getToken()

            if(token){
                const result = decodeToken(token)

                if(result){
                    setUser({id: result.sub, email: result.email, name: result.name })
                    setToken(token)
                    setIsAuthenticated(true)

                    // Hydrate fields that are not part of the JWT (e.g. avatar).
                    authService
                        .getMe()
                        .then((profile) => {
                            if (!profile) return
                            setUser({
                                id: profile.id,
                                email: profile.email,
                                name: profile.name,
                                avatar: profile.avatar ?? null,
                                points: profile.points,
                            })
                        })
                        .catch((profileError) => {
                            console.log(profileError, 'Could not refresh profile')
                        })
                }
             }
        } catch (error) {
            console.log(error, 'Bootstrap auth FAILED')
        } finally {
            setIsLoading(false)
        }
    }
   
    bootstrapAuth()
   
  },[])

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isAuthenticated,
        login,
        logout,
        updateUser,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = () => {
  return useContext(AuthContext);
};
