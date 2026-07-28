import { createContext, useState, type ReactNode } from "react";

type UserContextType = {
  user: string;
  login: (username: string) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<string>('FFFFFF');

  const login = (username: string) => {
    setUser(username);
  };

  return (
    <UserContext.Provider value={{ user, login }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContextProvider;
export { UserContext };