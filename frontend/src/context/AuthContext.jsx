import { createContext, useContext, useState } from "react";
import Cookies from "js-cookie";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() => {
        const userCookie = Cookies.get("user");
        return userCookie ? JSON.parse(userCookie) : null;
    });

    const [token, setToken] = useState(() => {
       return Cookies.get("token") || null;
    });

    const login = (userData, jwtToken) => {

        Cookies.set("token", jwtToken, {
            expires: 7
        });

        Cookies.set("user", JSON.stringify(userData), {
            expires: 7
        });

        setUser(userData);
        setToken(jwtToken);
    };

    const logout = () => {

        Cookies.remove("token");
        Cookies.remove("user");

        setUser(null);
        setToken(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);