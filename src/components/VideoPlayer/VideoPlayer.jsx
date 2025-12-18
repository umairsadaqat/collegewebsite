import React from "react";
import "./VideoPlayer.css";
import videoFile from "../../assets/college-video.mp4";

const VideoPlayer = ({ playState, setPlayState }) => {
  return (
    <div className={`video-player ${playState ? "" : "hide"}`}>
      <video src={videoFile} autoPlay muted controls></video>
      <img
        src="https://cdn-icons-png.flaticon.com/512/1828/1828778.png"
        alt="close"
        className="close-icon"
        onClick={() => setPlayState(false)}
      />
    </div>
  );
};

export default VideoPlayer;
