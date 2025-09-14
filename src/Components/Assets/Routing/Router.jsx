import { createBrowserRouter } from "react-router-dom";
import React, { Suspense, lazy } from "react";
import Layout from "./Outlet";
import ErrorWrapper from "./ErrorWrapper";
import { MainLoading } from "../../Includes/Loading";
import NoPage from "../../Includes/Nopage";

const TopSection = lazy(() => import("../../Pages/MainPage/TopSection"));
const Cv = lazy(() => import("../../Pages/CV/Cv"));
const Experience = lazy(() => import("../../Pages/Experiance/Experience"));
const Contact = lazy(() => import("../../Pages/Contact/Contact"));
const Collaborate = lazy(() => import("../../Pages/Collab/Collab"));
// const MotivatedWordsPage = lazy(() =>
//   import("../../Pages/MainPage/SecondPage")
// );

// simple fallback (can be a loader/spinner)

export const router = createBrowserRouter([
  {
    element: (
      <ErrorWrapper>
        <Layout />
      </ErrorWrapper>
    ),
    children: [
      {
        path: "/",
        element: (
          <Suspense fallback={<MainLoading />}>
            <TopSection />
          </Suspense>
        ),
      },
      {
        path: "/cv",
        element: (
          <Suspense fallback={<MainLoading />}>
            <Cv />
          </Suspense>
        ),
      },
      {
        path: "/projects",
        element: (
          <Suspense fallback={<MainLoading />}>
            <Experience />
          </Suspense>
        ),
      },
      {
        path: "/contact",
        element: (
          <Suspense fallback={<MainLoading />}>
            <Contact />
          </Suspense>
        ),
      },
      {
        path: "/collaborate",
        element: (
          <Suspense fallback={<MainLoading />}>
            <Collaborate />
          </Suspense>
        ),
      },
      {
        path: "/load",
        element: (
          <Suspense fallback={<MainLoading />}>
            <MainLoading />
          </Suspense>
        ),
      },
      // {
      //   path: "/coll",
      //   element: (
      //     <Suspense fallback={Loader}>
      //       <MotivatedWordsPage />
      //     </Suspense>
      //   ),
      // },
    ],
  },
  {
    path: "*",
    element: <NoPage />,
  },
]);
