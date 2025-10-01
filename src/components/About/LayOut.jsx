import React from 'react'

function LayOut({children}) {
  return (

<div className="flex flex-col min-h-screen">
      
      {/* 1. HEADER (Full Width, Different Background) */}
      <header className="w-full bg-blue-600 text-white p-4 shadow-md sticky top-0">
        {/* Constrain the content inside the full-width header */}
        <div className="max-w-[960px] mx-auto text-center">
             <h1 className="text-xl font-semibold">My Responsive App Header</h1>
        </div>
      </header>

      {/* 2. MAIN CONTENT AREA (Centered, Max-Width 960px) */}
      {/* The flex-grow class ensures the main area takes up all available vertical space, 
        pushing the footer to the bottom (works with min-h-screen on the parent).
      */}
      <main className="max-w-[960px] mx-auto p-4 flex-grow w-full">
          {children} {/* This is where the specific page content is rendered */}
      </main>

      {/* 3. FOOTER (Full Width, Different Background) */}
      <footer className="w-full bg-gray-800 text-white p-4 mt-8 sticky bottom-0">
        {/* Constrain the content inside the full-width footer */}
        <div className="max-w-[960px] mx-auto text-center">
            <p>&copy; 2025 Responsive Layout</p>
        </div>
      </footer>

</div>
  )
}

export default LayOut;