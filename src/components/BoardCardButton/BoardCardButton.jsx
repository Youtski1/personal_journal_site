import style from "./BoardCardButton.module.css";
import JournalAddButton from "../JournalAddButton/JournalAddButton";
import JournalItem from "../JournalItem/JournalItem";
import CardButton from "../CardButton/CardButton";

import { useUserContext } from "../../contexts/user_context";
import useJournalContext from "../../contexts/journal_context";

function BoardCardButton() {

    const { userId } = useUserContext();
    const { dataJournal, setActualJournalItem} = useJournalContext();


    const getUserJournalItems = () => {
        const userJournalItems = [];

        dataJournal.map((journalItem) => {
            if (journalItem.userId == userId) {
                userJournalItems.push(journalItem);
            };
        });

        return userJournalItems;
    };

    const userJournalItems = getUserJournalItems();

    if (userJournalItems.length == 0) {
        return <p>Создайте новую заметку...</p>;
    };

    const sortedJournalItem = (a, b) => {
        if (a.date < b.date){
            return 1;
        } else {
            return -1;
        }
    };

    return (
        <div className={style["board_card_button"]}>
            {userJournalItems.sort(sortedJournalItem).map((journalInfo) => (   
                <CardButton key={journalInfo.id} onClick={() => {setActualJournalItem(journalInfo);}}>
                  <JournalItem
                    title={journalInfo.title}
                    date={journalInfo.date}
                    description={journalInfo.description}
                  />
                </CardButton>
              ))}
        </div>
    );
}

export default BoardCardButton;