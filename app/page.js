app/page.js
'use client';

import { useState } from 'react';

export default function Home() {
 const [ssid, setSsid] = useState('');
 const [result, setResult] = useState(null);
 const [loading, setLoading] = useState(false);

 const handleFind = async () => {
 if (!ssid) return;
 setLoading(true);
 setResult(null);

 try {
 const res = await fetch('/api/find', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({ ssid }),
 });

 const data = await res.json();
 setResult(data);
 } catch (err) {
 setResult({ error: 'Failed to connect to server.' });
 } finally {
 setLoading(false);
 }
 };

 return (
 <div style={styles.container}>
 <h1 style={styles.title}>WiFi Password Finder</h1>
 <div style={styles.card}>
 <input
 type="text"
 placeholder="Enter Network Name (SSID)"
 value={ssid}
 onChange={(e) => setSsid(e.target.value)}
 style={styles.input}
 />
 <button onClick={handleFind} disabled={loading} style={styles.button}>
 {loading ? 'Finding...': 'Find Password'}
 </button>

 {result && (
 <div style={styles.result}>
 <h3>Result:</h3>
 <p><strong>Network:</strong> {result.ssid}</p>
 <p><strong>Password:</strong> {result.password || result.error}</p>
 </div>
 )}
 </div>
 </div>
 );
}

const styles = {
 container: {
 display: 'flex',
 justifyContent: 'center',
 alignItems: 'center',
 minHeight: '100vh',
 backgroundColor: '#f0f2f5',
 fontFamily: 'Arial, sans-serif',
 },
 title: {
 color: '#333',
 marginBottom: '20px',
 },
 card: {
 backgroundColor: 'white',
 padding: '30px',
 borderRadius: '10px',
 boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
 width: '350px',
 },
 input: {
 width: '100%',
 padding: '10px',
 marginBottom: '15px',
 borderRadius: '5px',
 border: '1px solid #ccc',
 boxSizing: 'border-box',
 },
 button: {
 width: '100%',
 padding: '10px',
 backgroundColor: '#0070f3',
 color: 'white',
 border: 'none',
 borderRadius: '5px',
 cursor: 'pointer',
 fontSize: '16px',
 },
 result: {
 marginTop: '20px',
 padding: '15px',
 backgroundColor: '#e6f7ff',
 borderRadius: '5px',
 border: '1px solid #91d5ff',
 },
};
