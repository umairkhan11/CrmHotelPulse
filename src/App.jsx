import { useState } from "react";
import Login from "./Login";
import SignUp from "./SignUp";
import Dashboard from "./Dashboard";
import AddPerformance from "./AddPerformance";
import Compare from "./Compare";
import EditProfile from "./EditProfile";

export default function App() {
  const [page, setPage] = useState("login");
  if (page === "signup")         return <SignUp          onNavigate={setPage} />;
  if (page === "dashboard")      return <Dashboard       onNavigate={setPage} />;
  if (page === "addperformance") return <AddPerformance  onNavigate={setPage} />;
  if (page === "compare")        return <Compare         onNavigate={setPage} />;
  if (page === "editprofile")    return <EditProfile     onNavigate={setPage} />;
  return <Login onNavigate={setPage} />;
}
