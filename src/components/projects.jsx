import { Component, useState } from "react";
import Container from "react-bootstrap/Container";

export default class Projects extends Component {
  render() {
    return (
      <section id="portfolio" className="portfolio section-bg">
        <Container>
          <div className="section-title">
            <h2>Projects</h2>
          </div>

          <ul>
            <li className="project-item">
              <a
                className="project-name"
                href="https://youtubesummary.patrickho.dev/"
              >
                Youtube Summary (Web App):
              </a>
              An end-to-end serverless web application that extracts YouTube
              video transcripts, generates structured summaries using OpenAI,
              and optimizes performance and costs through asynchronous
              background processing and global caching.
              <span className="project-tech"> — AWS Lambda, SQS, DynamoDB, S3, React, TypeScript</span>
            </li>

            <li className="project-item">
              <a
                className="project-name"
                href="https://patrickho-134.github.io/visualisation-of-lifetime/"
              >
                Life Calendar (Web Development):
              </a>
              A visual timeline app that maps life in weeks, months, or years —
              encouraging reflection, goal-setting, and appreciation of personal
              growth and accomplishments.
              <span className="project-tech"> — ClojureScript, Reagent, Re-frame</span>
            </li>

            <li className="project-item">
              <a
                className="project-name"
                href="https://github.com/PatrickHo-134/learning_notes_app"
              >
                Learning Timeline (Web Development):
              </a>
              A full-stack Web App that enables users to create, organize, and
              archive learning notes, promoting effective self-paced learning and
              personal development.
              <span className="project-tech"> — Python, Django, React.js, Redux, Heroku</span>
            </li>

            <li className="project-item">
              <a
                className="project-name"
                href="https://patrickho-134.github.io/spelling-bee-cljs-reagent/"
              >
                Spelling Bee (Web Development):
              </a>
              A remade version of the New York Times’ Spelling Bee game.
              <span className="project-tech"> — ClojureScript, Reagent, Re-frame</span>
            </li>

            <li className="project-item">
              <a
                className="project-name"
                href="https://github.com/PatrickHo-134/puzzle-games"
              >
                Puzzle Games (Web Development):
              </a>
              A React application that features 3 popular games: tic tac toe,
              sudoku and crossword.
              <span className="project-tech"> — React</span>
            </li>
          </ul>

          <OtherProjects />
        </Container>
      </section>
    );
  }
}

function OtherProjects() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="other-projects">
      <button
        className="other-projects-toggle"
        onClick={() => setExpanded(!expanded)}
        style={{ background: "none", border: "none", cursor: "pointer", padding: "0.5rem 0", color: "inherit", fontWeight: 600 }}
      >
        {expanded ? "▾ Hide older projects" : "▸ Show older projects"}
      </button>

      {expanded && (
        <ul style={{ marginTop: "0.5rem" }}>
          <li className="project-item">
            <a
              className="project-name"
              href="https://github.com/PatrickHo-134/1problem-3languages"
            >
              1 Problem - 3 Languages (Coding Challenge):
            </a>
            Advent of Code 2020 solutions written in Python, JavaScript, and
            Clojure — demonstrating how thinking and coding style evolves when
            moving from OOP to functional programming.
          </li>

          <li className="project-item">
            <a
              className="project-name"
              href="https://github.com/PatrickHo-134/geographical-data-analysis/blob/master/Data_analysis_on_geographic_data.ipynb"
            >
              Depth To Basement Analysis and Prediction (Data Science):
            </a>
            Analysed a dataset from the Department of State Development (SA
            2018) and built a machine learning model to predict depth to
            basement rocks in the Gawler Craton.
          </li>

          <li className="project-item">
            <a
              className="project-name"
              href="https://www.youtube.com/watch?v=vsg7V2Czzp0&ab_channel=%E5%BC%A0%E7%82%AB%E5%BE%B7"
            >
              SeekParking (Uni Project):
            </a>
            A mobile app to help users find parking spaces in Melbourne CBD,
            with features for nearby search, navigation, filtering by time
            limits, and car-finding after parking.
          </li>

          <li className="project-item">
            <a
              className="project-name"
              href="https://github.com/PatrickHo-134/Vicroad-crash-visualisation-Shiny"
            >
              Visualisation of Road Crashes in Victoria (Data Science):
            </a>
            An interactive Shiny web application visualising all road crashes in
            Victoria, Australia.
          </li>

          <li className="project-item">
            <a
              className="project-name"
              href="https://github.com/PatrickHo-134/Data-analysis-challenge/tree/master"
            >
              Classifying News Articles using Machine Learning (Data Science):
            </a>
            Built a classifier to categorise 133,055 news articles into 24
            classes with best possible accuracy.
          </li>

          <li className="project-item">
            <a
              className="project-name"
              href="https://github.com/PatrickHo-134/covid19-analysis"
            >
              Data Analysis with Covid-19 Public Dataset (Data Science):
            </a>
            Exploratory data analysis on the Johns Hopkins University
            open-source Covid-19 dataset.
          </li>
        </ul>
      )}
    </div>
  );
}
