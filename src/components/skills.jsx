import React, { Component } from "react";
import { ProgressBar } from "react-bootstrap";
import "../assets/vendor/bootstrap/css/bootstrap.min.css";

function SkillProgressBar({ name, progressValue }) {
  return (
    <div className="progress">
      <span className="skill">
        {name}
        <i className="val">{progressValue}%</i>
      </span>
      <div className="progress progress-bar-wrap">
        <ProgressBar now={progressValue} />
      </div>
    </div>
  );
}

export default class Skills extends Component {
  render() {
    return (
      <section id="skills" className="skills section-bg">
        <div className="container">
          <div className="section-title">
            <h2>Skills</h2>
          </div>

          {/* ======= Languages & Frameworks ======= */}
          <div className="section-title">
            <h3>Languages &amp; Frameworks</h3>
          </div>
          <div className="row skills-content">
            <div className="col-lg-6">
              <SkillProgressBar name="Go (Golang)" progressValue={85} />
              <SkillProgressBar name="Python" progressValue={80} />
              <SkillProgressBar name="Clojure / ClojureScript" progressValue={85} />
            </div>
            <div className="col-lg-6">
              <SkillProgressBar name="JavaScript / TypeScript" progressValue={75} />
              <SkillProgressBar name="SQL" progressValue={80} />
              <SkillProgressBar name="React.js / Django" progressValue={75} />
            </div>
          </div>

          <br />

          {/* ======= Cloud & Infrastructure ======= */}
          <div className="section-title">
            <h3>Cloud &amp; Infrastructure</h3>
          </div>
          <div className="row skills-content">
            <div className="col-lg-6">
              <SkillProgressBar name="GCP (Cloud Run, Pub/Sub, BigQuery, Apigee)" progressValue={80} />
              <SkillProgressBar name="AWS (Lambda, S3, RDS, EC2, DynamoDB, SQS)" progressValue={75} />
            </div>
            <div className="col-lg-6">
              <SkillProgressBar name="Docker" progressValue={75} />
              <SkillProgressBar name="CI/CD (GitHub Actions, Bitbucket Pipelines)" progressValue={75} />
            </div>
          </div>

          <br />

          {/* ======= Architecture & Practices ======= */}
          <div className="section-title">
            <h3>Architecture &amp; Practices</h3>
          </div>
          <div className="row skills-content">
            <div className="col-lg-6">
              <SkillProgressBar name="Microservices / Serverless Architecture" progressValue={80} />
              <SkillProgressBar name="Event-Driven Applications / REST APIs" progressValue={80} />
            </div>
            <div className="col-lg-6">
              <SkillProgressBar name="PostgreSQL / DynamoDB" progressValue={80} />
              <SkillProgressBar name="Agile Delivery / Code Reviews" progressValue={85} />
            </div>
          </div>
        </div>
      </section>
    );
  }
}
