import React, { useEffect, useState } from "react";
import {
  deleteBillByID,
  filterByDates,
  getAllBills,
  sortBills,
} from "../../services";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import BillNavbar from "./BillNavbar";
import { VscFilePdf } from "react-icons/vsc";
import { RiDeleteBin6Line } from "react-icons/ri";
import { GrDocumentUpdate } from "react-icons/gr";
import {
  AiOutlineSortAscending,
  AiOutlineSortDescending,
} from "react-icons/ai";

const AllBills = () => {
  const [bills, setBills] = useState([]);
  const [sort, setSort] = useState({
    id: false,
    name: true,
    date: true,
  });

  const [date, setDate] = useState({
    fromDate: "",
    toDate: "",
  });

  const [filter, setFilter] = useState(false);

  useEffect(() => {
    allBills();
  }, []);

  const allBills = () => {
    getAllBills()
      .then((response) => setBills(response.data))
      .catch((error) => toast.error(error.message));
  };

  const handleDelete = (invoiceId) => {
    deleteBillByID(invoiceId)
      .then(() => {
        toast.success(`Invoice ${invoiceId} deleted`);
        allBills();
      })
      .catch((error) => toast.error(error.message));
  };

  const dataFromNav = (data) => {
    setBills(data);
  };

  const sortRecords = (s, queryValue) => {
    sortBills(queryValue)
      .then((response) => setBills(response.data))
      .catch((error) => toast.error(error.message));

    setSort({ ...sort, [s]: !sort[s] });
  };

  const handleFilter = (event) => {
    event.preventDefault();

    const from = date.fromDate.split("-").reverse().join("-");
    const to = date.toDate.split("-").reverse().join("-");

    filterByDates(from, to)
      .then((response) => setBills(response.data))
      .catch((error) => toast.error(error.message));

    setFilter(true);
  };

  const handleClear = (e) => {
    e.preventDefault();
    setDate({ fromDate: "", toDate: "" });
  };

  const clearFilter = (e) => {
    e.preventDefault();

    setDate({ fromDate: "", toDate: "" });

    getAllBills()
      .then((response) => setBills(response.data))
      .catch((error) => toast.error(error.message));
  };

  return (
    <div className="py-4">
      <div className="card col-md-11 col-12 mx-auto shadow-lg">
        <div className="card-body allBills">
          <BillNavbar dataFromNav={dataFromNav} />
          {bills.length !== 0 ? (
            <div
              className="d-flex justify-content-center table-responsive mt-4 mb-2 mx-3 overflow-auto"
              style={{ maxHeight: "74vh", scrollbarWidth: "none" }}
            >
              <table className="table table-hover text-center">
                <thead>
                  <tr>
                    <th scope="col">
                      <div className="d-flex">
                        {sort.id ? (
                          <button
                            className="btn"
                            onClick={() => sortRecords("id")}
                          >
                            <AiOutlineSortAscending />
                          </button>
                        ) : (
                          <button
                            className="btn"
                            onClick={() => sortRecords("id", "invoiceIDDesc")}
                          >
                            <AiOutlineSortDescending />
                          </button>
                        )}
                        <div className="mt-2">Invoice ID</div>
                      </div>
                    </th>
                    <th scope="col">
                      <div className="d-flex">
                        {sort.name ? (
                          <button
                            className="btn"
                            onClick={() => sortRecords("name", "custNameAsc")}
                          >
                            <AiOutlineSortAscending />
                          </button>
                        ) : (
                          <button
                            className="btn"
                            onClick={() => sortRecords("name", "custNameDesc")}
                          >
                            <AiOutlineSortDescending />
                          </button>
                        )}
                        <div className="mt-2">Name</div>
                      </div>
                    </th>
                    <th scope="col">
                      <div className="d-flex">
                        <div className="mb-1">Description</div>
                      </div>
                    </th>
                    <th scope="col">
                      <div className="d-flex">
                        <div className="mb-1">Total Amount</div>
                      </div>
                    </th>
                    <th scope="col">
                      <div className="d-flex">
                        {sort.date ? (
                          <button
                            className="btn"
                            onClick={() => sortRecords("date", "billDateAsc")}
                          >
                            <AiOutlineSortAscending />
                          </button>
                        ) : (
                          <button
                            className="btn"
                            onClick={() => sortRecords("date", "billDateDesc")}
                          >
                            <AiOutlineSortDescending />
                          </button>
                        )}
                        <div className="mt-2">Bill Date</div>
                        <div className="dropdown">
                          <button
                            className="btn dropdown-toggle"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          ></button>
                          <ul className="dropdown-menu dropdown-menu-dark">
                            <li>
                              <div className="px-4 py-1 d-flex flex-column gap-2">
                                <div className="d-flex gap-4">
                                  <label htmlFor="fromDate">From</label>
                                  <input
                                    type="date"
                                    id="fromDate"
                                    value={date.fromDate}
                                    onChange={(e) =>
                                      setDate({
                                        ...date,
                                        fromDate: e.target.value,
                                      })
                                    }
                                  />
                                </div>
                                <div className="d-flex gap-5">
                                  <label htmlFor="toDate">To</label>
                                  <input
                                    type="date"
                                    id="toDate"
                                    value={date.toDate}
                                    onChange={(e) =>
                                      setDate({
                                        ...date,
                                        toDate: e.target.value,
                                      })
                                    }
                                  />
                                </div>
                                <div className="d-flex gap-2 justify-content-center">
                                  <button
                                    className="btn btn-success btn-sm"
                                    onClick={handleFilter}
                                  >
                                    Filter
                                  </button>
                                  <button
                                    className="btn btn-sm btn-warning"
                                    onClick={handleClear}
                                  >
                                    Clear
                                  </button>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody className="table-group-divider">
                  {bills.map((bill) => (
                    <tr key={bill.invoiceId}>
                      <td>{bill.invoiceId}</td>
                      <td>{bill.custName}</td>
                      <td>{bill.billDescription}</td>
                      <td>{bill.totalAmount}</td>
                      <td>{bill.billDate}</td>
                      <td>
                        <div className="d-flex justify-content-center gap-4">
                          <Link
                            to={`/invoice/${bill.custName}/${bill.invoiceId}`}
                            className="btn btn-primary"
                          >
                            <VscFilePdf /> View
                          </Link>
                          <Link
                            to={`/update/${bill.invoiceId}`}
                            className="btn btn-warning"
                          >
                            <GrDocumentUpdate /> Update
                          </Link>
                          <button
                            className="btn btn-danger"
                            onClick={() => handleDelete(bill.invoiceId)}
                          >
                            <RiDeleteBin6Line /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <>
              {filter ? (
                <div className="d-flex justify-content-center my-5">
                  <button className="btn btn-primary" onClick={clearFilter}>
                    Clear Filter
                  </button>
                </div>
              ) : (
                <div
                  className="d-flex flex-column align-items-center gap-5"
                  style={{ marginTop: "100px", marginBottom: "100px" }}
                >
                  <h5>No bills available. Create new bill</h5>
                  <Link to={"/add_new"} className="btn btn-outline-primary">
                    Create New Bill
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllBills;
