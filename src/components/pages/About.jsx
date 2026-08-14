import UserList from "../hooks/UserList";
import Table from "../table/table";
import "./Pages.css";

function About() {
  return (
    <div className="page">
      <UserList/>
      <Table/>
    </div>
  );
}

export default About;