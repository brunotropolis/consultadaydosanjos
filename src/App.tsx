import { useEffect } from "react";

const App = () => {
  useEffect(() => {
    window.location.replace("/a-day-so-para-voce.html");
  }, []);
  return null;
};

export default App;
