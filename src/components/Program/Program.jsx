import React from 'react'
import './Program.css'
import program_1 from '../../assets/program-1.jpg'
import program_6 from '../../assets/program-6.jpg'
import program_7 from '../../assets/program-7.jpg'
import program_icon_1 from '../../assets/program-icon-1.png';
import program_icon_2 from '../../assets/program-icon-2.png';
import program_icon_3 from '../../assets/program-icon-3.png';
const Program = () => {
  return (
    <div className='programs'>
        <div className="program">
            <img src={program_1} alt=""/>
            <div className="caption">
                <img src={program_icon_1 }alt=""/>
                <p>Graduation Degree </p>
            </div>
        </div>
         
         <div className="program">
            <img src={program_6} alt=""/>
             <div className="caption">
                <img src={program_icon_2 }alt=""/>
                <p>Master Degree </p>
            </div>
        </div>
         <div className="program">
            <img src={program_7} alt=""/>
             <div className="caption">
                <img src={program_icon_3 }alt=""/>
                <p> Post Graduation</p>
            </div> 
        </div>
    </div>
  )
}

export default Program