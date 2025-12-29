"use client";

export default function CookiesPage() {
  return (
    <section className="min-h-screen bg-gray-50 py-20 px-6 md:px-20">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md border border-gray-100 p-8 md:p-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Política de cookies
        </h1>
        <p className="text-sm text-gray-500 mb-10">
          Última actualización: [dd/mm/aaaa]
        </p>

        <div className="space-y-8 text-sm text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              1. ¿Qué son las cookies?
            </h2>
            <p>
              Las cookies son pequeños archivos de texto que se almacenan en el
              dispositivo del usuario cuando visita ciertos sitios web. Se
              utilizan para garantizar el correcto funcionamiento del sitio,
              recordar preferencias del usuario o analizar el tráfico.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              2. Cookies utilizadas en este sitio
            </h2>
            <p>
              Este sitio web utiliza únicamente cookies técnicas necesarias para
              su correcto funcionamiento. No se utilizan cookies de análisis,
              publicidad ni perfiles de seguimiento.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              3. Gestión de cookies
            </h2>
            <p>
              El usuario puede configurar su navegador para aceptar o rechazar
              cookies, así como para eliminarlas después de cada sesión. Ten en
              cuenta que la desactivación de ciertas cookies técnicas podría
              afectar al funcionamiento del sitio web.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              4. Cambios en la política de cookies
            </h2>
            <p>
              Ergodent se reserva el derecho a modificar la presente política de
              cookies para adaptarla a novedades legislativas o cambios en la
              configuración del sitio. Se recomienda revisarla periódicamente.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}