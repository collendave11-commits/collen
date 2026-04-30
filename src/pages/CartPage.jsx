<button
  onClick={async () => {
    const res = await fetch('http://localhost:5000/api/sales/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_id: 1, // temporary (later use logged-in user)
        cart: cart
      })
    });

    const data = await res.json();
    alert(data.message);

    window.location.reload(); // reset cart
  }}
>
  Checkout
</button>