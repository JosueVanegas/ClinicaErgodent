const ContactHero = () => {
  return (
    <div>
      <section className="mt-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start px-10 ">
        <div className="w-full h-125 rounded-xl overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!4v1770160961552!6m8!1m7!1safHAPohIQkG8k8Df-Cy_Xw!2m2!1d40.62982406761155!2d-4.006631179357131!3f133.59248794583812!4f6.361592343647189!5f0.7820865974627469"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        {/* INFO DEL NEGOCIO */}
        <div>
          <h2 className="text-4xl font-bold text-primary mb-6">
            Información de contacto
          </h2>

          <div className="space-y-3 text-gray-700 text-xl">
            <p>
              <span className="font-semibold text-primary">Dirección:</span>
              <br />
              C. Real, 34, Plta. 1 of. 7, 28400 Collado Villalba, Madrid
            </p>

            <p>
              <span className="font-semibold text-primary">Móvil:</span>
              <br />
              <a
                href="tel:+34638662485"
                className="hover:text-primary transition"
              >
                +34 638 66 24 85
              </a>
            </p>

            <p>
              <span className="font-semibold text-primary">Email:</span>
              <br />
              <a
                href="mailto:clinicaergodent@gmail.com"
                className="hover:text-primary transition"
              >
                clinicaergodent@gmail.com
              </a>
            </p>

            <div>
              <p className="font-semibold text-primary mb-2">Horario:</p>
              <div className="space-y-1 text-sm">
                <p>Lunes — 10:00 a 13:00 • 15:00 a 20:00</p>
                <p>Martes — 10:00 a 13:00 • 15:00 a 20:00</p>
                <p>Miércoles — 10:00 a 18:00</p>
                <p>Jueves — 10:00 a 13:00 • 15:00 a 20:00</p>
                <p>Viernes — 10:00 a 18:00</p>
                <p className="text-gray-500 italic mt-2">
                  Sábados y domingos cerrado
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactHero;
