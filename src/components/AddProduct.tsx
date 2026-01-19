import React, { useState } from 'react'
import { Product } from '../data/Product'

type Props = {
  onAdd: (product: Product) => void
  onClose: () => void
}

const AddProduct = ({ onAdd, onClose }: Props) => {
  const [form, setForm] = useState({
    name: '',
    price: '',
    category: '',
  })

  const handleSubmit = () => {
    if (!form.name || !form.price || !form.category) return

    onAdd({
      id: Date.now(),
      name: form.name,
      price: Number(form.price),
      category: form.category,
      inStock: true,
    })

    onClose()
  }

  return (
    <div className='fixed inset-0 bg-black/60 flex items-center justify-center z-50'>
      <div className='bg-neutral-800 p-6 rounded-2xl w-80 flex flex-col gap-3'>
        <input
          placeholder='Name'
          className='p-2 rounded bg-neutral-700'
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder='Price'
          type='number'
          className='p-2 rounded bg-neutral-700'
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
        />
        <input
          placeholder='Category'
          className='p-2 rounded bg-neutral-700'
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
        />

        <div className='flex justify-between mt-3'>
          <button
            className='bg-red-500 px-4 py-2 rounded-full border-2 hover:scale-95 hover:cursor-pointer' 
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className='bg-green-500 px-4 py-2 rounded-full border-2 hover:scale-95 hover:cursor-pointer'
            onClick={handleSubmit}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddProduct
