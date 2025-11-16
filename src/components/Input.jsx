import React from 'react'

function Input({label, type, name, value, onChange, placeholder}) {
  return (
    <div>
      <label className='block my-4'>
        <span className='block text-sm font-medium my-1'>
            {label}
        </span>
        <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className='border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full'
        />
      </label>
    </div>
  )
}

export default Input
