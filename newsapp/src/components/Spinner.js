import React from 'react';
import spinner from './hourglass.gif';

function Spinner(){
    return (
      <div className='text-center'>
        <img src={spinner} alt="loading" />
      </div>
    )
  }


export default Spinner;
