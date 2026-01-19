import React, { useState } from 'react'
import { Products as initialProducts } from '../data/Product'
import AddProduct from './AddProduct'
import { EllipsisIcon, Plus } from 'lucide-react'
import { Product } from '../data/Product'

const Card = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [showAddForm, setShowAddForm] = useState(false)

  const removeProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id))
  }

  const editProduct = (id: number, updated: Product) => {
    setProducts(products.map(p => (p.id === id ? updated : p)))
  }

  return (
    <>
      <button
        className='ml-[85%] mt-5 flex items-center gap-2 hover:cursor-pointer hover:scale-95 bg-amber-600 p-2 rounded-full'
        onClick={() => setShowAddForm(true)}
      >
        <Plus size={14} /> Add Product
      </button>

      {showAddForm && (
        <AddProduct
          onAdd={product => setProducts([...products, product])}
          onClose={() => setShowAddForm(false)}
        />
      )}

      <div className='flex flex-wrap gap-8 mt-5 p-8 px-16'>
        {products.map(item => (
          <ProductCard
            key={item.id}
            item={item}
            onDelete={removeProduct}
            onEdit={editProduct}
          />
        ))}
      </div>
    </>
  )
}

const ProductCard = ({
  item,
  onDelete,
  onEdit,
}: {
  item: Product
  onDelete: (id: number) => void
  onEdit: (id: number, product: Product) => void
}) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [form, setForm] = useState(item)

  const handleSave = () => {
    onEdit(item.id, form)
    setIsEditing(false)
  }

  return (
    <div className='relative h-48 w-80 border-2 p-4 flex flex-col justify-between rounded-2xl bg-neutral-700'>
      <EllipsisIcon
        className='ml-auto cursor-pointer'
        size={15}
        onClick={() => setMenuOpen(!menuOpen)}
      />

      {menuOpen && (
        <div className='absolute top-8 right-4 bg-neutral-800 rounded-lg text-xs'>
          <p
            className='px-4 py-2 hover:bg-sky-500 cursor-pointer'
            onClick={() => {
              setIsEditing(true)
              setMenuOpen(false)
            }}
          >
            Edit
          </p>
          <p
            className='px-4 py-2 hover:bg-red-600 cursor-pointer'
            onClick={() => onDelete(item.id)}
          >
            Delete
          </p>
        </div>
      )}

      {isEditing ? (
        <>
          <input
            className='bg-neutral-600 p-1 rounded'
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
          <input
            className='bg-neutral-600 p-1 rounded'
            type='number'
            value={form.price}
            onChange={e =>
              setForm({ ...form, price: Number(e.target.value) })
            }
          />
          <input
            className='bg-neutral-600 p-1 rounded'
            value={form.category}
            onChange={e => setForm({ ...form, category: e.target.value })}
          />
        </>
      ) : (
        <>
          <p>Name : {item.name}</p>
          <p>Price : {item.price}</p>
          <p>Type : {item.category}</p>
        </>
      )}

      <div className='flex gap-3'>
        <button
          onClick={() => setForm({ ...form, inStock: !form.inStock })}
          className={`border rounded-full p-2 ${
            form.inStock ? 'bg-green-500' : 'bg-red-400'
          }`}
        >
          {form.inStock ? 'In Stock' : 'Out of Stock'}
        </button>

        {isEditing && (
          <button
            className='bg-blue-500 rounded-full p-2'
            onClick={handleSave}
          >
            Save
          </button>
        )}
      </div>
    </div>
  )
}

export default Card
