import "./Header.css";
import SelectUser from "../SelectUser/SelectUser";

function Header() {

    return ( 
        <>
            <img className="logo" src="/public/logo.svg" alt="Логотип журнала"/>
            <SelectUser/>
        </>
    );
}

export default Header;