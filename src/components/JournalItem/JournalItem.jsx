import style from "./JournalItem.module.css";
import CardButton from "../CardButton/CardButton";


function JournalItem(props) {
    return (
        <div className={style["journal-item"]}>
            <h2 className={style["journal-item__header"]}>{props.title}</h2>
            <div className={style["journal-item__body"]}>
                <div className={style["journal-item__date"]}>{props.date}</div>
                <div className={style["journal-item__description"]}>{props.description}</div>
            </div>  
        </div>
    );
}

export default JournalItem;