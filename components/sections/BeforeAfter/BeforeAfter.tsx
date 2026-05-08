import Image from 'next/image'
import './BeforeAfter.css'

export default function BeforeAfter() {
  return (
    <section className="before-after" id="before-after">
      <div className="before-after__inner">
        <div className="before-after__heading">
          <h2 className="before-after__title">Resultados que Transforman Vidas</h2>
          <p className="before-after__subtitle">Un testimonio de nuestra dedicación artesanal.</p>
        </div>
        <div className="before-after__image-wrap">
          <Image
            src="/images/before-after.png"
            alt="Comparación antes y después de la restauración de un oso de peluche"
            fill
            className="before-after__image"
          />
        </div>
      </div>
    </section>
  )
}
