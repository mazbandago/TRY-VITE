import React from 'react'
import LayOut from './components/About/LayOut';
import Clock from './components/Home/Clock';
import Contact from './components/contact Us/Contact';

function App() {
  return (
    <div>
    <LayOut>
      {/* This content will be passed as the {children} prop to the <main> element */}
      <h2 className="text-3xl font-bold mb-6">Welcome Home!</h2>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p>This is the content that is centered and constrained by the Layout component.</p>
      </div>
      <Clock />
      <Contact />
    </LayOut>
    </div>
  )
}

export default App;