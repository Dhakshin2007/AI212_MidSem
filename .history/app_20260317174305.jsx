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
            setResult("Predicted Price: INR " + data.predicted_price.toLocaleString() +" Lakhs Only ");
        } catch (err) {
            setResult("Error: Backend not connected");
        }
    }

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '10px', textAlign: 'center', fontFamily: 'Arial' }}>
            <h2 style={{ color: '#333' }}>House Price Predictor</h2>
            
            <input 
                type="number" 
                placeholder="Area (sqft)" 
                style={{ width: '90%', padding: '10px', margin: '10px 0' }}
                onChange={(e) => setArea(e.target.value)} 
            />
            
            <input 
                type="number" 
                placeholder="Bedrooms" 
                style={{ width: '90%', padding: '10px', margin: '10px 0' }}
                onChange={(e) => setBedrooms(e.target.value)} 
            />
            
            <input 
                type="number" 
                placeholder="Bathrooms" 
                style={{ width: '90%', padding: '10px', margin: '10px 0' }}
                onChange={(e) => setBathrooms(e.target.value)} 
            />

            <button 
                onClick={handlePredict}
                style={{ width: '95%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }}
            >
                Predict 
            </button>

            <div style={{ marginTop: '20px', fontWeight: 'bold', fontSize: '1.2em' }}>
                {result}
            </div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
