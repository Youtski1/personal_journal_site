import useJournalContext from "../../contexts/journal_context";
import styles from "./ButtonBasket.module.css";

function ButtonBasket() {

    const { actualJournalItem, removeItem, setActualJournalItem } = useJournalContext();

    const deleteItem = () => {
        removeItem(actualJournalItem);
        setActualJournalItem({});
    };

    return (
        <button className={styles["remove_button"]} onClick={deleteItem}>
            <img src="/public/basket.svg" alt="корзина" />
        </button>
    );
}


export default ButtonBasket;