import React, { Component } from "react";

export default class About extends Component {
  render() {
    return (
      <section id="about" className="about">
        <div className="container">
          <div className="section-title">
            <h2>About</h2>
            <p>
              A Software Engineer with 5+ years of professional experience
              building scalable backend systems and cloud-native applications.
              I'm detail-oriented and thrive in collaborative teams, tackling
              complex engineering challenges across the full stack.
            </p>
            <br />
            <p>What I can bring to the table:</p>
            <ul>
              <li>
                <strong>Backend & Cloud Engineering: </strong>Experienced in
                designing and maintaining RESTful APIs, serverless architectures,
                and microservices on AWS and GCP — including Cloud Run, Lambda,
                SQS, DynamoDB, and Apigee API Management.
              </li>
              <li>
                <strong>Full Stack Development: </strong>Hands-on experience
                building single-page web applications with React.js and
                integrating them with robust backend services using Go, Python,
                Clojure, and Django.
              </li>
            </ul>
            <br />
            <p>
              I'm passionate about software engineering best practices —
              clean code, meaningful code reviews, and clear technical
              documentation. In my free time I build side projects and write
              about things I've learned. Head to my portfolio to see what I'm
              working on!
            </p>
          </div>

          <div className="row">
            <div className="col-lg-4">
              <img
                src={require("../assets/img/myProfile.JPG")}
                className="img-fluid"
                alt=""
              />
            </div>
            <div className="col-lg-8 pt-4 pt-lg-0 content">
              <h3>Software Engineer</h3>
              <div className="row">
                <div className="col-lg-6">
                  <ul>
                    <li>
                      <i className="icofont-rounded-right"></i>
                      <strong>Phone:</strong> +61 410 978 468
                    </li>
                    <li>
                      <i className="icofont-rounded-right"></i>
                      <strong>City:</strong> Sydney, Australia
                    </li>

                    <li>
                      <i className="icofont-rounded-right"></i>
                      <strong>Email:</strong> patrickho1304@gmail.com
                    </li>
                  </ul>
                </div>

                <div className="col-lg-6">
                  <ul>
                    <li>
                      <i className="icofont-rounded-right"></i>
                      <strong>Degree:</strong> Master of Data Science
                    </li>

                    <li>
                      <i className="icofont-rounded-right"></i>
                      <strong>LinkedIn:</strong>{" "}
                      <a href="https://www.linkedin.com/in/phat-vinh-ho-1304/">
                        Phat Vinh Ho
                      </a>
                    </li>

                    <li>
                      <i className="icofont-rounded-right"></i>
                      <strong>Blog:</strong>{" "}
                      <a href="/blog">
                        My Blog
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}
