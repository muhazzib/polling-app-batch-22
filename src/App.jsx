import CreatePoll from "./components/CreatePoll";
import Polls from "./components/Polls";
import Form from "./components/Form";

function App() {
  return (
    <div>
      <Form />
      <CreatePoll />
      <Polls />
    </div>
  );
}

export default App;