import React, { useEffect, useState } from 'react';


const API = import.meta.env.VITE_API_BASE_URL;


function formatUsd(cents) {
if (typeof cents !== 'number') return '';
return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
}


export default function ThankYou() {
const [data, setData] = useState(null);
const [error, setError] = useState('');
const params = new URLSearchParams(window.location.search);
const sessionId = params.get('session_id');


useEffect(() => {
if (!sessionId) return;
(async () => {
try {
const res = await fetch(`${API}/api/checkout-session/${sessionId}`);
const json = await res.json();
if (!res.ok) throw new Error(json?.error || 'Erè pou jwenn sesyon.');
setData(json);
} catch (err) {
setError(err.message);
}
})();
}, [sessionId]);


return (
<div style={{ maxWidth: 560, margin: '40px auto', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Arial' }}>
<h1>🎉 Mèsi anpil!</h1>
{error && <div style={{ background: '#fff5f5', padding: 12, border: '1px solid #ffd7d7', borderRadius: 8 }}>{error}</div>}


{data ? (
<>
<p>
Nou resevwa don ou a {data.mode === 'subscription' ? ' (chak mwa)' : ''}:
<br />
<strong>{formatUsd(data.amount_total)} {data.currency?.toUpperCase()}</strong>
</p>
{data.customer_details?.email && (
<p>Yon resi ap voye nan: <strong>{data.customer_details.email}</strong></p>
)}
<a href="/donate" style={{ display: 'inline-block', marginTop: 16 }}>Fè yon lòt don</a>
</>
) : (
!error && <p>Ap chaje detay yo…</p>
)}
</div>
);
}