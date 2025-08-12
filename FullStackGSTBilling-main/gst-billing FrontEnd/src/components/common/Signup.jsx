import { Link, useNavigate } from "react-router-dom";
import { signUp } from "../../services";
import { toast } from "react-toastify";
import { useState } from "react";
import { GrPowerReset } from "react-icons/gr";
import { CiSaveDown1 } from "react-icons/ci";
import { BiArrowBack } from "react-icons/bi";

const Signup = () => {
  const data = { fullName: "", email: "", userName: "", password: "" };
  const [user, setUser] = useState(data);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setUser({ ...user, [id]: value });
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    const request = { ...user };

    signUp(request)
      .then((response) => {
        toast.success(
          `New user ${response.data.userName} added successfully!!!`
        );
        navigate("/signin");
      })
      .catch((error) => toast.error(error.message));
  };

  return (
    <div
      className="siginback d-flex align-items-center"
      style={{ height: "100vh" }}
    >
      <div className="container">
        <div className="card mx-auto shadow-lg rounded col-sm-12 col-md-10 col-lg-8 col-xl-6 signup">
          <h5 className="card-title display-6 text-center mt-1 mb-0">
            Sign Up
          </h5>
          <hr />
          <div className="card-body mx-4 ">
            <form onSubmit={handleSignUp} className="mx-auto row d-flex gap-4 ">
              <div className="form-group form-floating col-11 mx-auto">
                <input
                  type="text"
                  className="form-control"
                  id="fullName"
                  placeholder="Enter User Name"
                  required
                  value={user.fullName}
                  onChange={handleChange}
                />
                <label htmlFor="fullName" className="ms-2">
                  Full Name :
                </label>
              </div>
              <div className="form-group form-floating col-11 mx-auto">
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="Enter Email"
                  required
                  value={user.email}
                  onChange={handleChange}
                />
                <label htmlFor="email" className="ms-2">
                  Email :
                </label>
              </div>
              <div className="form-group form-floating col-11 mx-auto">
                <input
                  type="text"
                  className="form-control"
                  id="userName"
                  placeholder="Enter User Name"
                  required
                  value={user.userName}
                  onChange={handleChange}
                />
                <label htmlFor="userName" className="ms-2">
                  User Name :
                </label>
              </div>
              <div className="form-group form-floating col-11 mx-auto">
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  placeholder="Enter Password"
                  required
                  value={user.password}
                  onChange={handleChange}
                />
                <label htmlFor="password" className="ms-2">
                  Password :
                </label>
              </div>
              <div className="gap-3 d-flex justify-content-center mt-3 mb-2">
                <button className="btn btn-success" type="submit">
                  <CiSaveDown1 /> Submit
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => setUser(data)}
                >
                  <GrPowerReset /> Reset
                </button>
                <Link to={"/signin"} className="btn btn-warning">
                  <BiArrowBack /> Back
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
