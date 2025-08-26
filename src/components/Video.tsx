import React from 'react';
import PropTypes from 'prop-types';

type VideoProps = {
  src: string;
  poster?: string;
  controls?: boolean;
};

const Video: React.FC<VideoProps> = ({ src, poster, controls = true }) => {
  return (
    <video className="w-full h-auto" controls={controls} poster={poster}>
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
};

Video.propTypes = {
  src: PropTypes.string.isRequired,
  poster: PropTypes.string,
  controls: PropTypes.bool
};

export default Video;
