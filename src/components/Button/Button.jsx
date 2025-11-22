import style from "./Button.module.css";
import { useState } from "react";
import cn from "classnames";

function Button({ text }){
    
    return (
        <button className={cn(style.button, style.accent)}>{text}</button>
    );
}

export default Button;