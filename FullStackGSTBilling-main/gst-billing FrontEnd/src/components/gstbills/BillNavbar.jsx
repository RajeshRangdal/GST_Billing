import React, { useState } from "react";
import { toast } from "react-toastify";
import { BsSearch } from "react-icons/bs";
import { searchByAnyInput } from "../../services";

const BillNavbar = ({ dataFromNav }) => {
  const [input, setInput] = useState("");

  const search = () => {
    searchByAnyInput(input)
      .then((response) => {
        dataFromNav(response.data);
        setInput("");
      })
      .catch((error) => toast.error(error.message));
  };

  return (
    <nav className="navbar navbar-expand-xl">
      <div className="container">
        <button
          className="navbar-toggler "
          data-bs-toggle="collapse"
          data-bs-target="#collapsibleNavId"
          aria-controls="collapsibleNavId"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse justify-content-end"
          id="collapsibleNavId"
        >
          <div className="d-flex justify-content-end">
            <input
              className="form-control me-sm-2 "
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search Bill"
            />
            <button
              className="btn btn-info my-2 my-sm-0 col-4"
              onClick={() => search()}
            >
              <BsSearch /> Search
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default BillNavbar;
