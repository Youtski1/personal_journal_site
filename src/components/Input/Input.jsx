import { forwardRef } from "react";
import styles from "./Input.module.css";
import cln from "classnames";

const Input = forwardRef(function Input({className, isValid=true, ...props}, ref){

    return (
        <input
        {...props}
        className={
            cln(styles[className], 
            {[styles["invalid"]]: !isValid},
        )}
        ref={ref}
        />
    );
});


export default Input;