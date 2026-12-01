import React from 'react'
import './Services.css'
import Services_Data from '../../assets/Services_Data'
const Services = () => {
  return (
    <div className='services' id='services'>
        <div className="services-title m-5">
        <h1>What I Do</h1>
        </div>
        <div className="services-container">
            {Services_Data.map((service,index)=>{
                return <div key={index} className="services-format">
            <h3>{service.s_no}</h3>
            <h2>{service.s_name}</h2>
            <p>{service.s_desc}</p>
            {/* <div className='servies-readmore'>
                <p>Read More</p>
                <img src={themePattern} alt="" height={40}/>
            </div> */}
            </div>
            })}
        </div>
    </div>
  )
}
export default Services