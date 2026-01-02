"use client";

export default function AvisoLegalPage() {
  return (
    <section className="min-h-screen bg-gray-50 py-20 px-6 md:px-20">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md border border-gray-100 p-8 md:p-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Aviso legal
        </h1>
        <p className="text-sm text-gray-500 mb-10">
          Última actualización: [02/01/2026]
        </p>

        <div className="space-y-8 text-sm text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              1. Titular del sitio web
            </h2>
            <p>
              En cumplimiento de lo dispuesto en la Ley 34/2002, de 11 de julio,
              de Servicios de la Sociedad de la Información y Comercio
              Electrónico (LSSI-CE), se informa que este sitio web es titularidad
              de <span className="font-semibold">Ergodent</span>.
            </p>
            <p className="mt-2">
              <span className="font-semibold">Titular:</span> Clínica dental Ergodent <br />
              <span className="font-semibold">NIF/CIF:</span> Disponible bajo solicitud por motivos de privacidad<br />
              <span className="font-semibold">Domicilio:</span>  C. Real, 34, Plta. 1 Of. 7, 28400 Collado Villalba, Madrid <br />
              <span className="font-semibold">Email:</span> clinicaergodent@gmail.com <br />
              <span className="font-semibold">Teléfono:</span> +34 614 534 102
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              2. Objeto
            </h2>
            <p>
              El presente sitio web tiene por objeto ofrecer información sobre
              los servicios odontológicos de Ergodent, así como facilitar el
              contacto con los usuarios mediante formulario o WhatsApp para la
              gestión de consultas y citas.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              3. Condiciones de uso
            </h2>
            <p>
              El acceso y uso de este sitio web atribuye la condición de usuario
              e implica la aceptación plena de las condiciones de uso vigentes.
              El usuario se compromete a hacer un uso adecuado de los contenidos
              y a no emplearlos para actividades ilícitas, ilegales o contrarias
              a la buena fe y al orden público.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              4. Propiedad intelectual e industrial
            </h2>
            <p>
              Todos los contenidos del sitio web, incluyendo textos, imágenes,
              logotipos, diseños y cualquier otro material susceptible de
              protección, son propiedad de Ergodent o de terceros que han
              autorizado su uso. Queda prohibida su reproducción, distribución o
              modificación sin autorización expresa del titular.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              5. Responsabilidad
            </h2>
            <p>
              Ergodent no se hace responsable de las decisiones que el usuario
              pueda tomar a partir de la información publicada en el sitio web,
              ni de los daños y perjuicios producidos en el sistema
              informático del usuario derivados del acceso o uso del sitio.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              6. Enlaces
            </h2>
            <p>
              Este sitio web puede contener enlaces a sitios de terceros. Ergodent
              no se responsabiliza de los contenidos ni de cualquier otro aspecto
              relacionado con dichos sitios externos.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              7. Legislación aplicable
            </h2>
            <p>
              La relación entre Ergodent y el usuario se regirá por la normativa
              española vigente y cualquier controversia se someterá a los
              Juzgados y Tribunales de Madrid.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}