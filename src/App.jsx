import { GoogleOAuthProvider } from "@react-oauth/google";
import LoginProvider from "./context/LoginProvider/LoginProvider";
import Login from "./components/Login/Login";

function App() {
  return (
    <>
      <GoogleOAuthProvider clientId="885885580401-oh7ku9qnsg7ossanteh89l5ccrmi9mfe.apps.googleusercontent.com">
        <LoginProvider>
          <Login />
        </LoginProvider>
      </GoogleOAuthProvider>
    </>
  );
}

export default App;
