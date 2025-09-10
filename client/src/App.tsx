
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserForm from "./components/userForm";
import SignInForm from "./components/SigninForm";


const App = () => {
  return (
    <>
  <div className="bg-gray-900 h-screen">
    <Router>
      <Routes>
        <Route path="/register" element={<UserForm />} />
        <Route path="/signin" element={<SignInForm/>} />
      </Routes>
    </Router>
  </div>
    </>
  );
};

export default App;
