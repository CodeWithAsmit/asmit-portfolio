import React from 'react'

export default function Skills(){
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['Java', 'Python', 'C', 'PRO*C', 'JavaScript', 'TypeScript', 'SQL']
    },
    {
      title: 'Frontend',
      skills: ['React.js', 'Bootstrap', 'HTML5', 'CSS3']
    },
    {
      title: 'Backend',
      skills: ['Spring Boot', 'Spring Cloud', 'Java EE', 'EJB', 'Tuxedo', 'FastAPI', 'Microservices', 'Batch Processing']
    },
    {
      title: 'APIs & Messaging',
      skills: ['REST APIs', 'JAX-RS', 'Swagger/OpenAPI', 'Kafka']
    },
    {
      title: 'Security & Auth',
      skills: ['Spring Security', 'OAuth2', 'OIDC', 'JWT', 'Entra ID (Azure AD)']
    },
    {
      title: 'Databases',
      skills: ['PostgreSQL', 'MongoDB', 'Oracle']
    },
    {
      title: 'Cloud & DevOps',
      skills: ['AWS', 'Docker', 'Git', 'Perforce', 'GitHub Actions', 'CI/CD', 'Linux', 'Cron']
    },
    {
      title: 'Testing & Practices',
      skills: ['TestNG', 'Unit Testing', 'Regression Testing', 'Test Automation', 'Jira', 'Agile/Scrum']
    },
    {
      title: 'AI & GenAI',
      skills: ['Agentic AI', 'AI Agents', 'Multi-Agent Orchestration', 'LLM Applications', 'Prompt Engineering', 'RAG', 'Tool Calling', 'Cursor CLI & SDK', 'Model Context Protocol (MCP)', 'FAISS', 'Vector Databases']
    },
    {
      title: 'CS Fundamentals',
      skills: ['Data Structures & Algorithms', 'System Design', 'OOP', 'DBMS']
    }
  ]

  return (
    <section id="skills" className="mb-5">
      <h3 className="mb-4">Technical Skills</h3>
      <div className="row g-3">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="col-md-6">
            <div className="card p-4 h-100">
              <h5 className="mb-3 fw-bold">{category.title}</h5>
              <div className="d-flex flex-wrap gap-2">
                {category.skills.map(skill => (
                  <span key={skill} className="badge skill-badge">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
