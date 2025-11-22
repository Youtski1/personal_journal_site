import { createContext } from "react";
import { useContext, useState } from "react";


const UserContext = createContext({
    userId: 1
});



export const UserContextProvider = ({ children }) => {
    const [userId, setUserId] = useState(1);

    return (
        <UserContext.Provider value={ { userId, setUserId } } >
            {children}
        </UserContext.Provider>
    );
};


export const useUserContext = () => useContext(UserContext);