import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0)

    const handaleAdd = () => {
        const newCount = count + 1;
        setCount(newCount);
    }

    const handaleRedius = () => {
        const rediusCount = count - 1;
        setCount(rediusCount);
    }
    return (
        <div className="counter">
            <h3>Counter: {count}</h3>
            <button onClick={handaleAdd}>Add</button>
            <button className="ml-10" onClick={handaleRedius}>Redius</button>
        </div>
    )
}