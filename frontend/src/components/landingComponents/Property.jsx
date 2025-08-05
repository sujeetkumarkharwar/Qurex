import React, { useEffect, useState } from 'react'
import { IoBedOutline } from "react-icons/io5";
import { useLocation} from "react-router-dom";
import { useNavigate } from 'react-router-dom';
import NavBar from './NavBar';
import axios from 'axios';
import Swal from 'sweetalert2';
const Property = () => {
  // const navigate=Navigate();
  const [listData, setListData] = useState([])
  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const response = await axios.get('http://localhost:9000/api/property-list');
    if (response?.data?.code == 200) {
      setListData(response?.data?.data)
    }

  }
  const location = useLocation();
  const navigate=useNavigate();
  const handleBuy = async (propertyId) => {
    const userData = JSON.parse(localStorage.getItem('userInfo'));
    if(!userData?._id){
      navigate('/login')
      return
    }
    const response = await axios.post('http://localhost:9000/api/buy', { userId: userData?._id, propertyId });
    if (response?.data?.code == 200) {
      Swal.fire({
        title: "Buy Property",
        text: response?.data?.message,
        icon: 'success'
      })
    } else {
      Swal.fire({
        title: "Buy Property",
        text: response?.data?.message,
        icon: 'error'
      })
    }
  }
  return (
    <>
      {location?.pathname != "/" && <NavBar />}
      
   <div className='row property py-5'>
      <div className="text-center mb-4">
        <div className="tagline">Properties</div>
        <h2 className="section-title">Featured Listings</h2>
      </div>

      <div className='col-sm-1'></div>
      <div className='col-sm-10'>
        <div className='row py-3 px-3'>

          {listData?.length > 0 ? (
            listData.map((item, index) => (
              <div className='col-sm-6 col-md-4 col-lg-3 px-2 mb-4' key={item?._id || index}>
                <div className="card mx-auto shadow-sm border-0 h-100 d-flex flex-column">
                  
                  {/* Reduced image height and object-fit for better look */}
                  <img
                    src={item?.pic ? `http://localhost:9000/img/${item.pic}` : '/default.jpg'}
                    className="card-img-top img-fluid"
                    alt={item?.title || "Property image"}
                    style={{
                      height: '180px',
                      objectFit: 'cover',
                      borderTopLeftRadius: '0.5rem',
                      borderTopRightRadius: '0.5rem'
                    }}
                  />

                  <div className="card-body d-flex flex-column">
                    <p className='mycolor1 mb-1'>
                      <b>${item?.price}</b>/Month
                    </p>
                    
                    <h5 className="card-title mycolor2 mb-2" style={{ fontSize: '1rem', fontWeight: '600' }}>
                      {item?.title}
                    </h5>

                    <p className="card-text featuredp mb-3" style={{ fontSize: '0.9rem', minHeight: '60px' }}>
                      {item?.description}
                    </p>

                    <div className='row mt-auto align-items-center'>
                      <div className='col-7 featureddiv featuredp'>
                        <p className='m-0 ps-2 d-flex align-items-center'>
                          <IoBedOutline className='me-1' /> {item?.area}
                        </p>
                        <span className='ps-2' style={{ fontSize: '0.75rem' }}>Home</span>
                      </div>

                      <div className='col-5 text-end'>
                        <button
                          onClick={() => handleBuy(item?._id)}
                          className='btn btn-sm btn-outline-danger'
                        >
                          Buy
                        </button>
                        
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center">
              <h4>No Record Found</h4>
            </div>
          )}

        </div>
      </div>
      <div className='col-sm-1'></div>
    </div>
    </>
  )
}
export default Property



