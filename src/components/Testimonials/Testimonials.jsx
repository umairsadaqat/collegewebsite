import React, {useRef} from 'react';
import './testimonials.css';
import next_icon from '../../assets/next-icon.png';
import back_icon from '../../assets/back-icon.png';
import user_1 from '../../assets/user-1.jpg';
import user_2 from '../../assets/user-2.jpg';
import user_3 from '../../assets/user-3.jpg';
import user_4 from '../../assets/user-4.jpg';

const Testimonials = () => {

    const slider = useRef();
    let tx = 0;

    const slideForward = ()=>{
      if(tx > -50){
        tx -= 25;
      }
      slider.current.style.transform = `translateX(${tx}%)`;

    }
     const slideBackward = ()=>{
      if(tx < 0){
        tx += 25;
      }
      slider.current.style.transform = `translateX(${tx}%)`;
        
    }
  return (
    <div className='testimonials'>
      <img src={next_icon} alt="Next" className='next-btn' onClick={slideForward}/>
      <img src={back_icon} alt="Back" className='back-btn' onClick={slideBackward}/>

      <div className='slider'>
        <ul ref={slider}>
          {/* USER 1 */}
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_1} alt='User 1' />
                <div>
                  <h3>William Jackson</h3>
                  <span>Unity College, USA</span>
                </div>
              </div>
              <p>
                Studying at Unity College has been one of the best experiences of my life.
                The professors are supportive, the learning environment is inspiring,
                and the campus community truly feels like family.
                I’ve grown academically and personally, and I’m grateful for every opportunity
                this college has offered me.
              </p>
            </div>
          </li>

          {/* USER 2 */}
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_2} alt='User 2' />
                <div>
                  <h3>Emily Carter</h3>
                  <span>Unity College, Canada</span>
                </div>
              </div>
              <p>
                Unity College helped me discover my passion for science and innovation. 
                The supportive environment and hands-on learning approach 
                made every class exciting and meaningful. 
                It’s truly a place where students are encouraged to dream big.
              </p>
            </div>
          </li>

          {/* USER 3 */}
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_3} alt='User 3' />
                <div>
                  <h3>Ayesha Khan</h3>
                  <span>Unity College, Pakistan</span>
                </div>
              </div>
              <p>
                What I love most about Unity College is the diversity and inclusiveness. 
                I’ve met people from different cultures and backgrounds, 
                learned from passionate teachers, and gained practical experience 
                that prepared me for the future.
              </p>
            </div>
          </li>

          {/* USER 4 */}
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_4} alt='User 4' />
                <div>
                  <h3>Sophia Lee</h3>
                  <span>Unity College, Australia</span>
                </div>
              </div>
              <p>
                My time at Unity College has been inspiring and unforgettable. 
                The teachers truly care about students’ growth, 
                and the extracurricular activities helped me build confidence and leadership skills. 
                I’m proud to be a part of this amazing college.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
