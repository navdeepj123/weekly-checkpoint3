import { useState } from 'react'
import { ExerciseBooks } from './items/ExerciseBooks'
import { Pens } from './items/Pens'
import { Pencils } from './items/Pencils'
import { Sharpener } from './items/Sharpener'
import { GlueSticks } from './items/GlueSticks'
import { QuantityDecorator } from './decorators/QuantityDecorator'

interface CartItem {
  id: string
  name: string
  unitCost: number
  selected: boolean
  quantity: number
}

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: 'exercisebooks', name: 'Exercise Books', unitCost: 30, selected: false, quantity: 1 },
    { id: 'pens', name: 'Pens', unitCost: 12, selected: false, quantity: 1 },
    { id: 'pencils', name: 'Pencils', unitCost: 10, selected: false, quantity: 1 },
    { id: 'sharpener', name: 'Sharpener', unitCost: 18, selected: false, quantity: 1 },
    { id: 'gluesticks', name: 'Glue Sticks', unitCost: 25, selected: false, quantity: 1 },
  ])

  const [totalCost, setTotalCost] = useState<number | null>(null)

  const handleCheckbox = (id: string) => {
    setCartItems(prev =>
      prev.map(ci => ci.id === id ? { ...ci, selected: !ci.selected } : ci)
    )
    setTotalCost(null)
  }

  const handleQuantity = (id: string, qty: number) => {
    setCartItems(prev =>
      prev.map(ci => ci.id === id ? { ...ci, quantity: qty } : ci)
    )
    setTotalCost(null)
  }

  const handleDisplayTotal = () => {
    let total = 0
    cartItems.forEach(ci => {
      if (ci.selected) {
        let itemInstance
        if (ci.id === 'exercisebooks') itemInstance = new ExerciseBooks()
        else if (ci.id === 'pens') itemInstance = new Pens()
        else if (ci.id === 'pencils') itemInstance = new Pencils()
        else if (ci.id === 'sharpener') itemInstance = new Sharpener()
        else itemInstance = new GlueSticks()
        const decorated = new QuantityDecorator(itemInstance, ci.quantity)
        total += decorated.getTotalCost()
      }
    })
    setTotalCost(total)
  }

  return (
    <div style={{ margin: '40px auto', maxWidth: '500px', fontFamily: 'Arial' }}>
      <h2>Shopping Cart - Stationery Shop</h2>
      <table border={1} cellPadding={8} style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Select</th>
            <th>Item</th>
            <th>Unit Cost (NZD)</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map(ci => (
            <tr key={ci.id}>
              <td style={{ textAlign: 'center' }}>
                <input
                  type="checkbox"
                  checked={ci.selected}
                  onChange={() => handleCheckbox(ci.id)}
                />
              </td>
              <td>{ci.name}</td>
              <td style={{ textAlign: 'center' }}>${ci.unitCost}</td>
              <td style={{ textAlign: 'center' }}>
                <select
                  value={ci.quantity}
                  onChange={(e) => handleQuantity(ci.id, parseInt(e.target.value))}
                  disabled={!ci.selected}
                >
                  {[1,2,3,4,5,6,7,8,9,10].map(n => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
      <button onClick={handleDisplayTotal}>Display Total Cost</button>

      {totalCost !== null && (
        <p><strong>Total Cost: ${totalCost} NZD</strong></p>
      )}
    </div>
  )
}

export default App