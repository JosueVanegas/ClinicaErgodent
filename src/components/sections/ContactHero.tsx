const ContactHero = () => {
    return (
        <div>
            {/* INFO + MAPA */}
<section className="mt-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start px-10 mb-20">
   {/* MAPA GOOGLE */}
  <div className="w-full h-90 rounded-2xl overflow-hidden shadow-lg">
    <iframe src="https://www.google.com/maps/embed?pb=!4v1770160961552!6m8!1m7!1safHAPohIQkG8k8Df-Cy_Xw!2m2!1d40.62982406761155!2d-4.006631179357131!3f133.59248794583812!4f6.361592343647189!5f0.7820865974627469" width="600" height="450" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
  </div>
  {/* INFO DEL NEGOCIO */}
  <div>
    <h2 className="text-4xl font-bold text-primary mb-6">
      Información de contacto
    </h2>

    <div className="space-y-5 text-gray-700 text-xl">
      <p>
        <span className="font-semibold text-primary">Dirección:</span><br />
        C. Real, 34, Plta. 1 of. 7, 28400 Collado Villalba, Madrid
      </p>

      <p>
        <span className="font-semibold text-primary">Móvil:</span><br />
        <a href="tel:+34638662485" className="hover:text-primary transition">
          +34 638 66 24 85
        </a>
      </p>

      <p>
        <span className="font-semibold text-primary">Email:</span><br />
        <a href="mailto:clinicaergodent@gmail.com" className="hover:text-primary transition">
         
clinicaergodent@gmail.com
        </a>
      </p>

      <p>
        <span className="font-semibold text-primary">Horario:</span><br />
        Lunes a Viernes — 10:00 a 20:00  
      </p>
    </div>
  </div>

 

</section>
        </div>
        
    );
}
 
export default ContactHero;