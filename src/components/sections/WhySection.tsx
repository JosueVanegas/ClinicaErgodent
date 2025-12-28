"use client"
export default function WhyChooseUs(){
    return(
        <div className="bg-base-100 py-8 sm:py-16 lg:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:gap-20">
       
        <div className="w-full max-w-lg">
          <div className="space-y-4">
            <p className="text-primary text-sm font-medium uppercase">¿ Porque escogernos ?</p>
            <h2 className="text-base-content text-2xl font-semibold md:text-3xl lg:text-4xl">
              Los mejores en nuestro campo
            </h2>
            <p className="text-slate-500  text-sm">
             Contamos con profecionales capacitados y con años de experiencias que benefician el resultado final de todos nuestros procedimientos
            </p>
          </div>

          <div className="mt-11 flex flex-col gap-6">
            <ul className="text-base-content space-y-6 text-lg font-medium">
              <li className="flex items-center space-x-2">
                <span className="icon-[tabler--circle-check] size-6 rtl:rotate-y-180"></span>
                <span>Precision & Cuidado en procedimientos </span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="icon-[tabler--circle-check] size-6 rtl:rotate-y-180"></span>
                <span>Atención de calidad & Profecionalismo</span>
              </li>
            </ul>
          </div>
        </div>


        <div>
          <img
            src="https://cdn.flyonui.com/fy-assets/blocks/marketing-ui/social-proof/widget.png"
            alt="Social Widget"
            className="w-full"
          />
        </div>
      </div>
    </div>
  </div>
    )
}