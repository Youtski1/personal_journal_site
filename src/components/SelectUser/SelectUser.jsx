import useJournalContext from "../../contexts/journal_context";
import { useUserContext } from "../../contexts/user_context";
import styles from "./SelectUser.module.css";


function SelectUser() {

    const { setUserId } = useUserContext();
    const { setActualJournalItem } = useJournalContext();

    const onChange = (e) => {
        setUserId(Number(e.target.value));
        setActualJournalItem({});
    };
    
    return (

        <select className={styles["select"]} onChange={onChange}>
            <option value={1}>Undefined</option>
            <option value={2}>Юшка</option>
        </select>
    );
}

export default SelectUser;