import React, { Component } from "react";
import "./TodoApp.css";

// Import FontAwesome
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

export default class TodoApp extends Component {
  state = {
    input: "",
    items: [],
  };

  OnhandleChange = (event) => {
    this.setState({
      input: event.target.value,
    });
  };

  storeItems = (event) => {
    event.preventDefault();
    const { input } = this.state;
    const Allitems = this.state.items;
    Allitems.push(input);

    this.setState({
      items: Allitems,
      input:""
    });
  };

  deleteItem=(index)=>{
    console.log(index);
    
    const Allitems=this.state.items
    Allitems.splice(index,1)

    this.setState({
      items:Allitems
    })

  }


  render() {
    const { input, items } = this.state;

    console.log(items);

    return (
      <div className="div-container">
        <h1>TodoApp</h1>
        <form className="input-section" onSubmit={this.storeItems}>
          <input
            type="text"
            value={input}
            onChange={this.OnhandleChange}
            placeholder="Add a new task..."
          />
        </form>

        <ul>
          {items.map((data, index) => (
            <li key={index}>
              {data}
              <FontAwesomeIcon
                icon={faTrash}
                style={{
                  color: "#99eaaf",
                  marginLeft: "10px",
                  cursor: "pointer",
                }}
                 onClick={()=>this.deleteItem(index)}
              />
             
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
