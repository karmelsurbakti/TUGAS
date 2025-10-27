import { useState } from 'react'

function App() {
  // Inisialisasi state 'count' dengan nilai awal 0
  const [count, setCount] = useState(0)

  // Fungsi untuk menambah nilai count
  const handleClick = () => {
    setCount(count + 1)
  }

  return (
    <div style={{
      textAlign: 'center',
      marginTop: '100px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1>Count Button</h1>
      <p>Jumlah klik: {count}</p>
      <button
        onClick={handleClick}
        style={{
          padding: '10px 20px',
          fontSize: '18px',
          borderRadius: '10px',
          border: 'none',
          backgroundColor: '#007bff',
          color: 'white',
          cursor: 'pointer'
        }}
      >
        Tambah
      </button>
    </div>
  )
}

export default App
