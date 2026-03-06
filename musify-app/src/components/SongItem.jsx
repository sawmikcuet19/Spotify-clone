import React from 'react'
import { useNavigate } from 'react-router-dom';

const SongItem = ({ image, name, desc, id }) => {
  const navigate = useNavigate();
    return (
      <div
        onClick={() => navigate(`/songs/${id}`)}
        className='min-w-[160px] max-w-[200px] p-2 px-3 rounded-lg cursor-pointer hover:bg-[#ffffff26] transition-all duration-300'>
        <img src={image} alt={name} className='rounded-md w-full aspect-square object-cover shadow-lg' />
        <p className="font-bold mt-2 mb-1 truncate">{name}</p>
        <p className="text-slate-200 text-sm truncate">{desc}</p>
      </div>
    )
}

export default SongItem