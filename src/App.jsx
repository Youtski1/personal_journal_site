import "./App.css";
import BoardCardButton from "./components/BoardCardButton/BoardCardButton";
import Body from "./Layouts/Body/Body";
import Header from "./components/Header/Header";
import LeftPanel from "./Layouts/LeftPanel/LeftPanel";
import JournalAddButton from "./components/JournalAddButton/JournalAddButton";
import JournalForm from "./components/JournalForm/JournalForm";
import { UserContextProvider } from "./contexts/user_context";
import { JournalContextProvider } from "./contexts/journal_context";


function App() {

  return (
    <JournalContextProvider>
      <UserContextProvider>
        <div className="app">
          <LeftPanel>
              <Header/>
              <JournalAddButton/>
              <BoardCardButton/>
          </LeftPanel>
          <Body>
              <JournalForm/>
          </Body>
        </div>
      </UserContextProvider>
    </JournalContextProvider>
  );
}


export default App;
