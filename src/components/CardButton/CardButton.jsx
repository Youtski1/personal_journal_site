import style from "./CardButton.module.css";


function CardButton({ children, ...props}) {

    return (
        <button {...props} className={style["card_button"]}>
            {children}
        </button>
    );
}

export default CardButton;