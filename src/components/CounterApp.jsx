import React, {useState} from 'react';

export default function CounterApp() {
   const [count, setCount] = useState(0);

   function increase() {
    setCount(count + 1 );
   }
   function decrease() {
    if (count > 0) {
        setCount(count -1 );
    }
   }

   return (
    <div style={styles.container}>

        <h1>Counter App</h1>

        <h2 style={styles.number}> {count} </h2>
        
        <button style={styles.button} onClick={increase}>count by increasing 1</button>
        <button style={styles.button} onClick={decrease}>count by decreasing 1</button>

    </div>
   );
}
const styles = {
    container: {
        textAlign: "center",
        marginTop: "50px",
    },

    number: {
        fontSize: "40px",
        margin: "20px",
    },

    button: {
        padding: "10px 20px",
        fontSize: "16px",
        margin: "10px",
        cursor: "pointer",
        borderRadius: "8px",
        border: "none",
        color: "white",
        backgroundColor: "#4CAF50",
    },
    };