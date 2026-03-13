export default function Header(){
    return (
          <header className="w-full bg-[#1E3A8A] py-6 shadow-sm">
      <div className="container mx-auto px-4 flex justify-start items-center">
          {/* REPRESENTACIÓN DEL LOGO */}
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-lg transition-transform group-hover:scale-105">
            <svg 
              viewBox="0 0 24 24" 
              className="h-6 w-6 fill-[#1E3A8A]" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>

          {/* NOMBRE DE LA COMPAÑÍA */}
          <h1 className="text-2xl font-bold tracking-tight text-[#F3F4F6]">
            <span className="opacity-80">Auto</span>Concilia
          </h1>
      </div>
    </header>)
}