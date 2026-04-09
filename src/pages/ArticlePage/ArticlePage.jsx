import React from 'react'
import Article from '../../components/Articles/Article'

function ArticlePage() {
  return (
    <div className='relative overflow-hidden bg-gradient-to-br from-[#1a5fc4] via-[#0f4fa8] to-[#0a3a7f]' id='mental-health'>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.15),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(86,191,255,0.10),_transparent_25%)] pointer-events-none" />
      <div className="relative z-10">
        <div className='text-3xl text-center p-14 md:text-5xl text-white'>Learn more about mental health.</div>
        <Article/>
      </div>
    </div>
  )
}

export default ArticlePage


