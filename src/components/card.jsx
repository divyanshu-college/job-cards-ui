import React from 'react'
import { Bookmark } from "lucide-react";
const Card = (props) => {
  console.log(props.company);
  
  return (
     <div className="card">
        {/* Top Section */}
        <div className="top">
          <img src={props.brandLogo} alt="" />
          <button className="save-btn">
            Save <Bookmark size={14} />
          </button>
        </div>

        {/* Center Section */}
        <div className="center">
          <div className="company-info">
            <span className="brand">{props.company}</span>
            <span className="post-date">{props.datePosted}</span>
          </div>
          <h2>{props.post}</h2>
          <div className='tags'>
            <span className="tag1">{props.tag1}</span>
            <span className="tag2">{props.tag2}</span>
          </div>
        </div>

        {/* Bottom Section (Footer) */}
        <div className="card-footer">
          <div className="left-info">
            <h3>{props.pay}</h3>
            <p>Mumbai, India</p>
          </div>
          <button className="apply-btn">Apply Now</button>
        </div>
      </div>
  )
}

export default Card
