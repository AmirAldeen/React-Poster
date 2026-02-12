import React from "react";
import ReactDOM from "react-dom/client";
import NewPost, { action as newPostAction } from "./routes/NewPost";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Posts, { loader as postsLoader } from "./Posts"; // ← هنا الصواب
import "./index.css";
import RootLayout from "./routes/RootLayout";
import PostDetails, {
  loader as postDetailsLoader,
} from "./Components/PostDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <Posts />,
        loader: postsLoader, // ← الآن يعمل
        children: [
          {
            path: "/create-posts",
            element: <NewPost />,
            action: newPostAction,
          },
          {
            path: "/:postId", // يجب أن تبدأ بـ : لقراءة params
            element: <PostDetails />,
            loader: postDetailsLoader,
          },
        ],
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
