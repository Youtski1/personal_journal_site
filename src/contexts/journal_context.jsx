import { createContext, useState } from "react";
import { useContext } from "react";
import useLocalStorage from "../hooks/use_localstorage.hook";

const JournalContext = createContext(null);


export function JournalContextProvider({ children }) {

    const [dataJournal, setDataJournal] = useLocalStorage("data");
    const [actualJournalItem, setActualJournalItem] = useState({});

    const addItem = (item) => {
        setDataJournal([...dataJournal, 
            {
                ...item, 
                id: dataJournal.length > 0 ? Math.max(...dataJournal.map(item => item.id)) + 1 : 1
            }
        ]);
    };

    const saveItem = (savedItem) => {
        const itemIndex = dataJournal.findIndex(item => item.id == savedItem.id);
        const newJournal = [...dataJournal];
        newJournal[itemIndex] = savedItem;
        setDataJournal(newJournal);
    };

    const removeItem = (removeItem) => {
        const itemIndex = dataJournal.findIndex(item => item.id == removeItem.id);
        const newJournal = [...dataJournal];
        newJournal.splice(itemIndex, 1);
        setDataJournal(newJournal);
    };

    return (
        <JournalContext.Provider value={{ dataJournal, addItem, saveItem, actualJournalItem, setActualJournalItem, removeItem }}>
            {children}
        </JournalContext.Provider>
    );
}


const useJournalContext = () => useContext(JournalContext);


export default useJournalContext;