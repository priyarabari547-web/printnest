import Input from './Input'
import Button from './Button'

function ProductForm({ onSave }) {
  return (
    <div className="bg-white p-4 rounded shadow max-w-md">
      <Input label="Product Name" placeholder="Enter product name" />
      <Input label="Price" placeholder="Enter price" />
      <Button text="Save" onClick={onSave} />
    </div>
  )
}

export default ProductForm