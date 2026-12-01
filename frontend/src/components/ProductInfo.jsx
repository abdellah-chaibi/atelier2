export default function ProductInfo() {
  const name = 'Clavier sans fil'
  const price = 249
  const quantity = 12

  return (
    <section className="product-card" aria-labelledby="product-name">
      <h2 id="product-name">{name}</h2>
      <dl>
        <div>
          <dt>Prix</dt>
          <dd>{price} DH</dd>
        </div>
        <div>
          <dt>Quantité en stock</dt>
          <dd>{quantity}</dd>
        </div>
      </dl>
    </section>
  )
}
