"use client";

export default function PrivacidadPage() {
  return (
    <section className="min-h-screen bg-gray-50 py-20 px-6 md:px-20">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md border border-gray-100 p-8 md:p-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Política de privacidad
        </h1>
        <p className="text-sm text-gray-500 mb-10">
          Última actualización: [02/01/2026]
        </p>

        <div className="space-y-8 text-sm text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              1. Responsable del tratamiento
            </h2>
            <p>
              De acuerdo con el Reglamento (UE) 2016/679 (RGPD), se informa al
              usuario de que los datos personales que facilite serán tratados por:
            </p>
            <p className="mt-2">
              <span className="font-semibold">Responsable:</span> Clínica Ergodent S.L <br />
              <span className="font-semibold">Nombre comercial:</span>Clínica Ergodent S.L<br />
              <span className="font-semibold">Email:</span> clinicaergodent@gmail.com <br />
              <span className="font-semibold">Teléfono:</span> +34 614 534 102 <br />
              <span className="font-semibold">Domicilio:</span>  C. Real, 34, Plta. 1 de 7, 28400 Collado Villalba, Madrid
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              2. Datos que recopilamos
            </h2>
            <p>
              A través del formulario de contacto del sitio web se recaban los
              siguientes datos personales:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Nombre</li>
              <li>Email</li>
              <li>Servicio de interés</li>
              <li>Fecha preferida</li>
              <li>Mensaje o motivo de la consulta</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              3. Finalidad del tratamiento
            </h2>
            <p>
              Los datos se tratan con las siguientes finalidades:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Responder a consultas enviadas a través del formulario.</li>
              <li>Gestionar citas y solicitudes de información.</li>
              <li>
                Facilitar la comunicación con el usuario a través de WhatsApp u otros
                medios de contacto proporcionados.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              4. Base legal
            </h2>
            <p>
              La base jurídica para el tratamiento de los datos es el
              consentimiento del usuario, otorgado al enviar el formulario de
              contacto (art. 6.1.a RGPD).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              5. Comunicación de datos y WhatsApp
            </h2>
            <p>
              Los datos proporcionados pueden utilizarse para contactar al usuario
              mediante WhatsApp. WhatsApp es un servicio prestado por Meta
              Platforms, Inc., con servidores situados fuera del Espacio Económico
              Europeo, lo que puede implicar una transferencia internacional de
              datos. Al utilizar este medio, el usuario acepta esta condición.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              6. Plazo de conservación
            </h2>
            <p>
              Los datos se conservarán únicamente durante el tiempo necesario para
              gestionar la consulta, cita o relación derivada de la misma, y
              posteriormente se suprimirán o anonimizarán, salvo obligación legal de
              conservación.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              7. Derechos del usuario
            </h2>
            <p>
              El usuario puede ejercer sus derechos de acceso, rectificación,
              supresión, oposición, limitación del tratamiento y portabilidad
              enviando una solicitud a:
            </p>
            <p className="mt-2">
              <span className="font-semibold">Email:</span> clinicaergodent.es
            </p>
            <p className="mt-2">
              Asimismo, tiene derecho a presentar una reclamación ante la Agencia
              Española de Protección de Datos (AEPD) si considera que se han
              vulnerado sus derechos en materia de protección de datos.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              8. Seguridad
            </h2>
            <p>
              Ergodent aplica las medidas técnicas y organizativas necesarias para
              garantizar la seguridad de los datos personales y evitar su
              alteración, pérdida, tratamiento o acceso no autorizado.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}