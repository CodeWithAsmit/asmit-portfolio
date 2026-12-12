import React from 'react'

export default function Experience(){
  const items = [
    {
      role: 'Software Engineer (AI Platform Engineer)',
      company: 'Amdocs, Pune, India',
      period: 'Sep 2023 – Present',
      groups: [
        {
          title: 'Agentic SDLC Platform — Symphony',
          bullets: [
            'Designed and built Symphony, an Agentic SDLC (aSDLC) orchestration platform in Python that drives Jira user stories through requirements bootstrap, design generation, coding, automated code review, and unit-test gap analysis via Cursor CLI AI agents in one click.',
            'Engineered workflow orchestration — JQL-driven work selection, an idempotent state ledger for exactly-once processing, label-based stage gating, bounded retry loops, structured logging, email notifications, and cron-based pickup for a fully unattended pipeline.',
            'Built 4 custom Model Context Protocol (MCP) servers powering the platform — Jira SSO (authentication, artifact retrieval, issue transitions), class deployment (Java compile, package, server bounce), remote SSH for multi-environment server operations, and Rapido Scrum for automated test execution.',
            'Closed the aSDLC loop through Rapido Scrum, running sanity, scenario, REST API, and full regression suite executions against the Spring Boot runtime, with AI-assisted root-cause analysis on failures.'
          ]
        },
        {
          title: 'Mainframe Modernization & Migration',
          bullets: [
            'Designed and developed Clyde, a full-stack enterprise platform replacing legacy mainframe systems for AT&T, improving system scalability and maintainability using Spring Boot and React.',
            'Implemented secure REST APIs with Spring Security and MS Entra (Azure AD) OAuth2/OIDC integration, featuring role-based access control for Admin/User authorization.',
            'Deployed on AWS EC2 with RDS (PostgreSQL) using IAM authentication and SSL/TLS encryption; containerized with Docker and automated builds/deployments via GitHub Actions CI/CD pipelines.',
            'Delivered 5+ enterprise mainframe-to-Python migration projects for AT&T, building an AI-powered orchestration agent that analyzed legacy FOCUS/FEX programs and drove the end-to-end conversion workflow, alongside scalable Python batch processing pipelines and cloud-native backend services on AWS (EC2, RDS, IAM) and PostgreSQL.'
          ]
        },
        {
          title: 'AT&T Telecom (BSS)',
          bullets: [
            'Developed 5G feature enhancements in a Java EE / EJB enterprise telecom platform — spanning EJB session beans, remote interfaces, and data-layer descriptors — delivered behind runtime feature flags through Perforce streams and Swarm code review.',
            'Developed REST APIs with JAX-RS and OpenAPI/Swagger, orchestrating existing EJB session beans through new request/response DTOs, input validation, and structured exception handling.',
            'Delivered features across AT&T product initiatives including Broadband Facts, Auto Unlock Device, Next Up Anytime, 5G, and Connected Car IoT, developed using C, PRO*C, Tuxedo, and Batch Jobs.',
            'Developed a long-running C daemon through Pro*C into a Java Tuxedo service that maps an FML request to JSON, calls an external REST API, and maps the response back. Timeouts, rate limits, and refusals return inside a successful Tuxedo reply, and the daemon writes that outcome on the row.'
          ]
        },
        {
          title: 'AI-Powered Developer Tooling',
          bullets: [
            'Built an intelligent code navigation tool using FAISS and Sentence Transformers with semantic search over code embeddings and rule-based workflows, enabling developers to locate code by describing business processes.',
            'Created an Oracle database MCP server that lets AI agents query enterprise schemas directly from chat, accelerating defect triage and data analysis during feature development.',
            'Engineered an AI-powered Log Analyzer leveraging React, FastAPI, SSH automation, and LLM integration to retrieve remote logs, analyze stack traces, navigate source code, and recommend resolutions for code defects, database inconsistencies, and configuration issues.',
            'Delivered an AI-powered test automation platform using React, Spring Boot, TestNG, and Cursor SDK orchestration to convert business test cases into executable workflows, automate API execution and database validation, provide AI-assisted failure analysis, and streamline JIRA defect management, significantly reducing manual testing and debugging effort.'
          ]
        }
      ]
    }
  ]

  return (
    <section id="experience" className="mb-5">
      <h3 className="mb-4">Experience</h3>
      <div className="row g-4">
        {items.map((it) => (
          <div key={it.role} className="col-12">
            <div className="card p-4 experience-card">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start mb-3">
                <div className="mb-2 mb-md-0">
                  <h4 className="fw-bold mb-1">{it.role} <span className="text-primary">— {it.company}</span></h4>
                  <div className="text-muted">{it.period}</div>
                </div>
              </div>
              {it.groups.map((group) => (
                <div key={group.title} className="mb-4">
                  <h5 className="fw-bold mb-2">{group.title}</h5>
                  <ul className="experience-list mb-0">
                    {group.bullets.map((b, bulletIdx) => (
                      <li key={bulletIdx} className="experience-bullet">{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
