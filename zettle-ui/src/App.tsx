import { useState } from "react";

const App = () => {
    const [count, setCount] = useState(0);
    return (
        <div>
            <h1 className="text-xl">Hello World</h1>
            <button className="button" onClick={() => setCount(count + 1)}>
                Increment {count}
            </button>
        </div>
    );
};

export default App;
