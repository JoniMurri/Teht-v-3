import { AthleteProvider } from "./context/AthleteProvider";
import AthleteList from "./components/AthleteList";

function App() {
  return (
    <AthleteProvider>
      <AthleteList />
    </AthleteProvider>
  );
}

export default App;
