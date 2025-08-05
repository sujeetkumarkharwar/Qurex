import React, { useEffect, useState } from 'react'
import { IoBedOutline } from "react-icons/io5";
import { LuBedSingle } from "react-icons/lu";
import { FaVectorSquare } from "react-icons/fa";
import NavBar from '../landingComponents/NavBar'
import axios from 'axios';
const AdminPropertyList = () => {
  const [listData, setListData] = useState([])
  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const response = await axios.get('http://localhost:9000/api/property-list');
     if(response?.data?.code==200){
      setListData(response?.data?.data)
     }

  }

console.log(listData,"ghgfyuyiuoiopiujfuoi9uyt");

  return (
    <>
      <NavBar />
      {/* <div className='row property py-5'>
        <div className="text-center ">
          <div className="tagline ">Properties </div>
          <h2 className="section-title">Featured Listings</h2>
        </div>
        <div className='col-sm-1'></div>
        <div className='col-sm-10'>
          <div className='row py-3 px-3 '>
            {listData?.map((item, index) => {
              return (<>
                <div className='col-sm-3  px-3 mb-4'>
                  <div className="card  mx-auto shadow-lg border border-0">
                    <img src={`http://localhost:9000/img/${item?.pic}`}  className="card-img-top img-fluid featuredimg" alt="..." />
                    <div className="card-body">
                      <p className='mycolor1'><b>${item?.price}</b>/Month</p>
                      <h5 className="card-title"><b className='mycolor2'>{item?.title}</b></h5>
                      <p className="card-text featuredp ">{item?.description}</p>
                      <div className='row'>
                        <div className='col-4 featureddiv featuredp'>
                          <p className='m-0 ps-2'>{item?.area}<IoBedOutline /></p>
                          <span className='ps-2'>Bedrooms</span>
                        </div>
                         
                      </div>
                    </div>
                  </div>
                </div>
              </>)
            })}
            {listData?.length == 0 && <h1 className='text-center'>No Record Found</h1>}
          </div>
        </div>
        <div className='col-sm-1'></div>
      </div> */}
      <div className='row property py-5'>
  <div className="text-center mb-4">
    <div className="tagline">Properties</div>
    <h2 className="section-title">Featured Listings</h2>
  </div>

  <div className='col-sm-1'></div>

  <div className='col-sm-10'>
    <div className='row py-3 px-3 justify-content-center'>
      {listData?.length > 0 ? (
        listData.map((item, index) => (
          <div key={index} className='col-md-6 col-lg-3 px-3 mb-4'>
            <div className="card shadow-sm h-100 border-0">
              <img
                src={`http://localhost:9000/img/${item?.pic}`}
                className="card-img-top img-fluid"
                alt={item?.title || 'Property Image'}
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body">
                <p className='mycolor1 mb-1'><b>${item?.price}</b> / Month</p>
                <h5 className="card-title mycolor2">{item?.title}</h5>
                <p className="card-text text-muted" style={{ fontSize: '0.95rem' }}>
                  {item?.description?.length > 100
                    ? item.description.slice(0, 100) + '...'
                    : item.description}
                </p>
                <div className='d-flex align-items-center mt-2'>
                  <IoBedOutline className="me-2" size={20} />
                  <div>
                    <p className='m-0'>{item?.area}</p>
                    <small className='text-muted'>Bedrooms</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <h4 className='text-center'>No Record Found</h4>
      )}
    </div>
  </div>

  <div className='col-sm-1'></div>
</div>

    </>
  )
}

export default AdminPropertyList
