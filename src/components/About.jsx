import React from 'react'

export default function About(){
  return (
    <section id="about" className="mb-5">
      <div className="card p-4">
        <h3>About Me</h3>
        <p className="text-muted">Full-Stack &amp; AI Platform Engineer with 3+ years of experience building scalable enterprise applications using Spring Boot, Python, React, and AWS. Specialized in Agentic AI systems — multi-agent orchestration platforms, LLM-powered developer tooling, and Model Context Protocol (MCP) servers that automate the software development lifecycle end to end. Strong background in microservices architecture, event-driven systems (Kafka), backend performance optimization, data structures, and system design. Also delivered mainframe modernization projects, bridging legacy systems with modern cloud-native architectures.</p>
        <div className="row">
          <div className="col-md-8">
            <ul className="list-unstyled">
              <li><strong>Role:</strong> Software Engineer (AI Platform Engineer), Amdocs</li>
              <li><strong>Location:</strong> Pune, India</li>
              <li><strong>Email:</strong> amclpatna001@gmail.com</li>
              <li><strong>Phone:</strong> +91 7004145409</li>
              <li><strong>Education:</strong> MCA — MNNIT Allahabad (CPI: 8.4/10)</li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5>Tech highlights</h5>
            <div>
              {['Agentic AI', 'MCP', 'Python', 'Spring Boot', 'Java EE', 'React', 'AWS', 'Kafka'].map(s=>(
                <span key={s} className="badge bg-light me-1 mb-1">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
