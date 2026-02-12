import { Outlet } from "react-router-dom";
import MainHeader from "../Components/MainHeader";

export default function RootLayout() {
  return (
    <>
      <MainHeader />
      <Outlet />
    </>
  );
}
