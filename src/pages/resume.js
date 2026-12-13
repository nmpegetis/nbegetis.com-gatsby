import React from "react"
import { graphql } from "gatsby"
import { PageLayout, PageTitle, WorkHistory } from "../components"
import { SEO, Utils } from "../utils"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import Container from "react-bootstrap/Container"

const ResumePage = ({ data }) => {
  const history = data.allMarkdownRemark.edges || []
  const images = data.allFile.edges || []
  const imageMap = Utils.getImageMap(images, /\/[work].*\/|$/)
  return (
    <PageLayout>
      <SEO title="Resume" />
      <PageTitle title="Resume">
        &nbsp;
        <a href="../../resume.pdf" target="_blank" download aria-label="Resume (PDF, opens in new tab)">
          <FontAwesomeIcon
            style={{ fontSize: "2rem" }}
            icon={["fas", "file-download"]}
            className="icons file"
          />
        </a>
      </PageTitle>
      <Container className="text-start resume-intro">
        <p className="print-only">
          Zürich, Switzerland · nmpegetis@gmail.com · linkedin.com/in/nmpegetis
          · github.com/nmpegetis
        </p>
        <h2>Profile</h2>
        <p>
          Engineer and team lead with 14+ years in software, 8+ of them in
          financial services (SIX, Credit Suisse, Eurobank). I build with
          Claude Code and the Claude API, with a person staying in control of what the AI proposes. MSc in
          Bioinformatics &amp; Data Science; Facebook PyTorch Scholarship (Top
          5%).
        </p>
        <h2 className="mt-4">Experience</h2>
      </Container>
      <Container className="pt-3" fluid>
        {history.map(({ node }) => (
          <div key={node.id}>
            <WorkHistory
              frontmatter={node.frontmatter}
              image={imageMap[node.fields.slug]}
              html={node.html}
            />
            <hr className="w-75" />
          </div>
        ))}
      </Container>
      <Container className="text-start resume-extra">
        <h2>Education</h2>
        <ul>
          <li>
            <b>MSc in Bioinformatics, Data Science and Information
            Technologies</b>, NKUA / TEI Athens / NCSR, Athens. GPA 8.66/10
            (Excellent), 2nd in class. June 2019
          </li>
          <li>
            <b>BSc in Informatics and Telecommunications</b>, National and
            Kapodistrian University of Athens. GPA 7.78/10 (Very Good), top 8%.
            September 2012
          </li>
        </ul>
        <h2 className="mt-4">Certificates and scholarships</h2>
        <ul>
          <li>SAFe DevOps Practitioner (SDP), Scaled Agile, 2024</li>
          <li>
            Facebook PyTorch Scholarship (Facebook, Udacity), final project 98%
            (top 5%), 2018
          </li>
        </ul>
        <h2 className="mt-4">Technical skills</h2>
        <ul>
          <li><b>Code:</b> TypeScript, JavaScript, React, Node.js, Java, Python, Angular, Vue.js, C#, C++, C</li>
          <li><b>Tools:</b> Git, GitHub Actions, GitLab CI/CD, Jenkins, Argo CD, Docker, Red Hat OpenShift, Netlify, Stripe, Sentry, Better Stack, Playwright, Gradle, Jira</li>
          <li><b>Databases:</b> PostgreSQL, Oracle, SQL Server, MongoDB, MySQL, SQLite; GraphQL</li>
          <li><b>AI:</b> Claude API and Claude Code, OpenAI and Gemini APIs, OCR (Tesseract), PyTorch, machine learning</li>
          <li><b>Also:</b> team leadership, stakeholder and Product Owner collaboration, AI adoption and enablement, training and workshops, incident, change and release management, regulated financial-market infrastructure (FINMA/SNB), system architecture, DevOps</li>
        </ul>
        <h2 className="mt-4">Languages</h2>
        <p>
          Greek (native), English (C2), Spanish (B2), French (B2), German (B1)
        </p>
        <p className="text-muted">Recommendations are available on demand.</p>
      </Container>
    </PageLayout>
  )
}

export default ResumePage

export const query = graphql`
  query {
    allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/work/" } }
      sort: { frontmatter: { startDate: DESC } }
    ) {
      edges {
        node {
          id
          html
          frontmatter {
            company
            location
            position
            tags
            startDate(formatString: "MMM YYYY")
            endDate(formatString: "MMM YYYY")
          }
          fields {
            slug
          }
        }
      }
    }
    allFile(
      filter: {
        extension: { eq: "png" }
        relativePath: { regex: "/company/" }
        relativeDirectory: { regex: "/content/work/" }
      }
    ) {
      edges {
        node {
          childImageSharp {
            gatsbyImageData(width: 400, placeholder: BLURRED)
          }
          relativePath
        }
      }
    }
  }
`
