import React, { use } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import NavBar from "./components/landingComponents/NavBar";

const NotFound = () => {
  const navigate = useNavigate();
  useEffect(() => {
    // navigate('/login')
  }, []);

  return (
    <>
    <NavBar/>
      <div className="row">
  <div className="col-3"></div>
  <div className="col-6 text-center m-5 p-4 border">
    <div>
         <h1 className="text-black">404 </h1>
    </div>
    <div><h1 className="text-danger">Not Found ?</h1></div>
   
  </div>
  <div className="col-3"></div>
</div>


    </>
  );
};

export default NotFound;
