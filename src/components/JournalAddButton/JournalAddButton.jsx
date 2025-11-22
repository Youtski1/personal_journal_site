import style from "./JournalAddButton.module.css";
import useJournalContext from "../../contexts/journal_context";


function JournalAddButton(props) {

    const { setActualJournalItem } = useJournalContext();


    return (
        <button onClick={() => setActualJournalItem({})} className={style["journal_add_button"]}>
            <img src="/public/plus.svg" alt="Плюс" />
            Новое воспоминание
        </button>
    );
}


export default JournalAddButton;