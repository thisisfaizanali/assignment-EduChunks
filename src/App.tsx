import { useEffect } from "react";
import Dashboard from "./components/Dashboard";
import { setupMessageListener } from "./iframe/setupMessageListener";

function App() {
  useEffect(() => {
    setupMessageListener();
  }, []);

  return <Dashboard />;
}

export default App;