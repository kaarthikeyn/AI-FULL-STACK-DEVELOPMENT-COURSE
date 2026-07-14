import { useState } from "react";

function SearchBar(props){
  const[input, setInput]=useState("")
  function submit(e){
    e.preventDefault();
    props.onSearch(input);
  }
  function change(e){
    const value = e.target.value;
    if (/^[A-Za-z\s]*$/.test(value)) {
      setInput(value);
    }
  }
  return(
    <form className="searchbar" onSubmit={submit}>
      <span className="searchbar-icon">🔍</span>
      <input
        className="searchbar-input"
        value={input}
        onChange={change}
        placeholder="Enter City Name"
      />
      <button className="searchbar-button" type="submit">Search</button>
    </form>
  );
}
export default SearchBar;