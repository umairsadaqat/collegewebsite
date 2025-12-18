import React from 'react';
import './About.css';
import about_img from '../../assets/about.jpg';
import play_icon from '../../assets/play-icon.png';

const About = ({ setPlayState }) => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_img} alt="About" className='about-img'/>
        <img 
          src={play_icon} 
          alt="Play Icon" 
          className='play-icon' 
          onClick={() => setPlayState(true)} 
        />
      </div>

      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h4>Our Mission and Vision</h4>
        <p>We aim to create a community of learners who are passionate about knowledge and eager to make a difference in the world. Through innovative teaching methods and modern technology, we ensure that every student reaches their full potential.</p>
        <p>Our mission is to provide a holistic education that blends academics with ethics, creativity, and leadership. We believe that true success lies not only in personal growth but also in contributing to the betterment of society.</p>
        <p>With world-class facilities, dedicated faculty, and a strong focus on research, our university continues to shape future leaders who will face global challenges with confidence, responsibility, and compassion.</p>
      </div>
    </div>
  );
};

export default About;
