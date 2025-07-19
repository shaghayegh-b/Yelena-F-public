import { GoogleOAuthProvider } from "@react-oauth/google";
import LoginProvider from "./context/LoginProvider/LoginProvider";
import Login from "./components/Login/Login";

function App() {
  return (
    <>
      <GoogleOAuthProvider clientId="608677016288-s917p8munr9ciiu5e1aaii16v6i9v4iv.apps.googleusercontent.com">
        <LoginProvider>
          <Login />
        </LoginProvider>
      </GoogleOAuthProvider>
    </>
  );
}

export default App;
