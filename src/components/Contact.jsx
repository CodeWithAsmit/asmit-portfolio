import React from 'react'

export default function Contact(){
  return (
    <section id="contact" className="mb-5">
      <h3 className="mb-3">Contact</h3>
      <div className="card p-3">
        <p className="mb-1">Email: <a href="mailto:amclpatna001@gmail.com">amclpatna001@gmail.com</a></p>
        <p className="mb-1">Phone: +91 7004145409</p>
        <p className="mb-1">Portfolio: <a href="https://codewithasmit.github.io/asmit-portfolio/" target="_blank" rel="noreferrer">codewithasmit.github.io/asmit-portfolio</a></p>
        <div className="mt-3">
          <a className="btn btn-outline-primary me-2" href="https://github.com/CodeWithAsmit" target="_blank" rel="noreferrer">GitHub</a>
          <a className="btn btn-outline-secondary me-2" href="https://linkedin.com/in/asmit-mohan-726230215" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn btn-outline-secondary me-2" href="https://leetcode.com/u/mohan_018/" target="_blank" rel="noreferrer">LeetCode</a>
          <a className="btn btn-outline-secondary" href="https://www.geeksforgeeks.org/profile/asmit2020ca018" target="_blank" rel="noreferrer">GeeksforGeeks</a>
        </div>
      </div>
    </section>
  )
}
