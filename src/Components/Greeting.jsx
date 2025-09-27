
function Greeting({name = 'Guest'}){

    return (
        <div className="card">
            <h2>'Hello, {name}!'</h2>
        </div>
    );
}

export default Greeting;