import Roll from "./components/
Roll";

function App() {
  const user = {
    { name: "User 1", age:23 },
    { name: "User 2", age:24 },
    {}name: ""
    dept: "CSE"
    bloodGroup: "o+",
    address: "Visakhapatnam"
  };

  return (
    <>
      <Roll user={user} />
    </>
  );
}

export default App;
     