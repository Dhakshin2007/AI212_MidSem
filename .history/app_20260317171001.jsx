function App() {
    const [area, setArea] = React.useState('');
    const [bedrooms, setBedrooms] = React.useState('');
    const [bathrooms, setBathrooms] = React.useState('');
    const [result, setResult] = React.useState('');

    async function handlePredict() {
        if (!area || !bedrooms || !bathrooms) {
            alert("Please fill all fields!");
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/predict', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ area, bedrooms, bathrooms })
            });
            const data = await response.json();
            setResult("Predicted Price: $" + data.predicted_price);
        } catch (err) {
            setResult("Error: Backend not running");
        }
    }

    return (
        <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
            <h2>House Predictor</h2>
            <div>
                <input 
                    type="number" 
                    placeholder="Area" 
                    onChange={(e) => setArea(e.target.value)} 
                />
            </div>
            <div>
                <input 
                    type="number" 
                    placeholder="Bedrooms" 
                    onChange={(e) => setBedrooms(e.target.value)} 
                />
            </div>
            <div>
                <input 
                    type="number" 
                    placeholder="Bathrooms" 
                    onChange={(e) => setBathrooms(e.target.value)} 
                />
            </div>
            <br />
            <button onClick={handlePredict}>Predict Price</button>
            <h3 id="result">{result}</h3>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

It is not like that to remove everything give some little touch very little not so excessive coding also not excessive css also