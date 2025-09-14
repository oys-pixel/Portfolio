import { Suspense } from "react";
import "./App.css";
import { RouterProvider } from "react-router-dom";
import { MainLoading } from "./Components/Includes/Loading";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Network from "./Components/Includes/Network";
import { router } from "./Components/Assets/Routing/Router";

function App() {
  return (
    <Network>
      <>
        <Suspense fallback={<MainLoading />}>
          <RouterProvider router={router} />
        </Suspense>
        <ToastContainer />
      </>
    </Network>
  );
}
export default App;