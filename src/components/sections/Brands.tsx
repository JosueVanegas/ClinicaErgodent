

export default function Brands() {
    return (
        <section className="py-5 px-4 bg-white">
            <h1 className="text-center text-6xl pt-5 pb-5 font-bold text-black">Seguros</h1>
        <h3 className="text-xs font-medium text-slate-600 text-center">seguros con los que trabajamos como clínica</h3> 
        <div className="flex items-center w-max mx-auto mt-10">
      
            <div className=" flex items-center justify-center h-16 w-44 sm:w-60 sm:h-20  ">
                   <img alt=""  className="p-5" src="/brands/giradental.png"></img>
            </div>
            <div className="text-gray-400 text-5xl">
                |
            </div>
            <div className=" flex items-center justify-center h-16 w-44 sm:w-60 sm:h-20  ">
                <img alt=""  className="p-5" src="/brands/segurosatocha.png"></img>
            </div>
 
        </div>
    </section>
    );
};