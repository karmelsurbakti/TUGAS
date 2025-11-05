import { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000); // update setiap 1 detik

    return () => clearInterval(interval); // bersihkan interval saat komponen dihapus
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>Jam Digital</h1>
      <h2>{time.toLocaleTimeString()}</h2>
      <p>{time.toDateString()}</p>
    </div>
  );
}

export default App;
