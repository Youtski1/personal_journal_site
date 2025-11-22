import style from "./JournalForm.module.css";
import Button from "../Button/Button";
import { useEffect, useRef } from "react";
import { useReducer } from "react";
import cn from 'classnames';
import { initDate, formReducer } from "./JournalForm.state";
import Input from "../Input/Input";

import { useUserContext } from "../../contexts/user_context";
import useJournalContext from "../../contexts/journal_context";
import ButtonBasket from "../ButtonBaket/ButtonBasket";


function JournalForm() {

    const [formState, dispatchForm] = useReducer(formReducer, initDate);
    const {actualJournalItem, dataJournal, saveItem, addItem} = useJournalContext();
    const { isValid, values, isFormReady} = formState;
    const { userId } = useUserContext();

    const titleRef = useRef(null);
    const dateRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        if (actualJournalItem.id) {
            dispatchForm({type: "SET_ITEM", payload: actualJournalItem});
        }
        else {
            dispatchForm({type: "CLEAR"});
        }
    }, [actualJournalItem]);

    useEffect(() => {
        dispatchForm({type: "CLEAR"});
    }, [userId]);

    const focusError = () => {
        switch(true) {
            case !isValid.title: {
                titleRef.current.focus();
                break;
            }

            case !isValid.date: {
                dateRef.current.focus();
                break;
            } 

            case !isValid.text: {
                textRef.current.focus();
            }
        }
    };

    const onChange = (e) => {
        dispatchForm({
            type: "SET_VALUE", 
            payload: {name: e.target.name, value: e.target.value}
        });
    };

    useEffect(() => {
        if (isFormReady){
            addItem({...values, userId});
            dispatchForm({type: "CLEAR"});
        }

    }, [isFormReady, addItem, values, userId]);

    const addJournalItem = (event) => {
        event.preventDefault();

        if (isValid.title && isValid.text && isValid.date){

            if (!actualJournalItem.id){
                console.log(actualJournalItem);
                return dispatchForm({type: "SAVE"});
            }
            console.log(actualJournalItem);
            saveItem({...values, userId, id: actualJournalItem.id });
        }
        else {
            focusError();
        }

    };

    return (
        <form className={style["journal_form"]} onSubmit={addJournalItem}>

            <div className={cn(style["field_title"], {[style.invalid]: !isValid.title})}>
                <Input isValid={isValid.title} className="journal_form__input-title" ref={titleRef} onChange={onChange} placeholder="Введите название..." type="text" name="title" value={values.title}/>
                {actualJournalItem.id && <ButtonBasket/> }
            </div>
            <div className={cn(style["field_date"], {[style.invalid]: !isValid.date})}>
                <label htmlFor="date" className={style.label}>
                    <img src="/public/date.svg" alt="дата" />
                    <span>Дата</span>
                </label>
                <Input isValid={isValid.date} className="journal_form__input-date" ref={dateRef} id="date" onChange={onChange} type="date" value={values.date} name="date"/>
            </div>
            <div className={style["field_description"]}>
                <label htmlFor="description" className={style.label}>
                    <img src="/public/tag.svg" alt="теги" />
                    <span>Метки</span>
                </label>
                <Input className="journal_form__input-description" onChange={onChange} id="description" placeholder="Введите метку..." type="text" value={values.description} name="description"/>
            </div>
            <div className={cn(style['field_text'], {[style.invalid]: !isValid.text})}>
                <textarea className={style["journal_form__input-text"]} ref={textRef} onChange={onChange} placeholder="Ввод..." name="text" id="" cols="70" value={values.text} rows="10"></textarea>
            </div>
            <Button text="Сохранить"/>
        </form>
    );

}

export default JournalForm;