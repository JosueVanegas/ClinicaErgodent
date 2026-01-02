const ContactHero = () => {
    return (
        <div>
            {/* INFO + MAPA */}
<section className="mt-10 max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-start px-10 mb-20">
  
  {/* INFO DEL NEGOCIO */}
  <div>
    <h2 className="text-2xl font-bold text-gray-900 mb-6">
      Información de contacto
    </h2>

    <div className="space-y-5 text-gray-700 text-sm">
      <p>
        <span className="font-semibold text-primary">Dirección:</span><br />
        C. Real, 34, Plta. 1 Of. 7, 28400 Collado Villalba, Madrid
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

  {/* MAPA GOOGLE */}
  <div className="w-full h-80 rounded-xl overflow-hidden shadow-md border border-gray-200">
    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3615.473128499665!2d-4.0065918!3d40.6297049!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd417414eebd060d%3A0x8fecada5e94488bc!2sCl%C3%ADnica%20Dental%20Ergodent!5e1!3m2!1ses!2ses!4v1767033065986!5m2!1ses!2ses" width="600" height="450" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
  </div>

</section>
        </div>
        
    );
}
 
export default ContactHero;