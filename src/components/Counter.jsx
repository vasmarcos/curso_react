import { useState} from "react"

function Counter() {
    const [count, setCount] = useState(0);

    const add = () => setCount(count + 1);

    const sub = () => setCount(c => Math.max(0, c - 1))

    return (
        <div className="d-flex align-items-center gap-3">
            <button className="btn btn-outline-danger" onClick={sub}>-</button>
            <span className="badge bg-light text-dark fs-6 px-3">{count}</span>
            <button className="btn btn-outline-success" onClick={add}>+</button>
            <button className="btn btn-outline-primary" onClick={add}>Comprar</button>
        </div>
    );
}

export default Counter