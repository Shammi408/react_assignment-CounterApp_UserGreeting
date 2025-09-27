import {useState} from 'react';

function Counter({initial = 0}){
    const [count, setCount] = useState(initial);
    const [message, setMessage] = useState('');

    const increaseCount = () =>{
        setCount(count => count + 1)
    }
    const decreaseCount = () =>{
        setCount( count => {
        if( count <= 0 ){
            // console.log("Counter cannot be negative!");
            setMessage('Counter cannot be Negative!');
            return 0;
        }
        setMessage('');
        return count -1;
        })
    }
    const resetCount = () =>{
        setMessage('');
        setCount(0)
    }

    return (
        <>

        <div className="card">
            <h3>Counter App</h3>
            <p>Count is {count}</p>
            <button onClick={ increaseCount }>Add 1</button>
            <button onClick={ decreaseCount }>Remove 1</button>
            <button onClick={ resetCount }>Reset</button>

            {message && <p style={{ color: 'red' }}>{message}</p>}
        </div>

        </>
    )
}

export default Counter;