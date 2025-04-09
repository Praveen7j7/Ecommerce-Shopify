import { Route, Switch, BrowserRouter as Router } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import Products from "./components/Products";
import ipConfig from "./ipConfig.json";

export const config = {
  endpoint: `http://${ipConfig.workspaceIp}:8082/api/v1`,

};

function App() {
  return (
    <Router>
      <div className="App">
        <Switch>
          <Route exact path="/" component={Products} />
          <Route path="/register" component={Register} />
          <Route path="/login" component={Login} />
          //To be done very efficiently
    <Register />
        </Switch>
      </div>
    </Router>
    
  )
}

export default App;
