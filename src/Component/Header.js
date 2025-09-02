import React, { Component, useState } from "react";
import mysvg from "./../mysvg.svg";

function Header() {
  return (
    <div className="container text-center">
      <div className="row">
        <div className="col-1">Logo</div>
        <div className="col-6"></div>
        <div className="col">Everything Design</div>
        <div className="col">Playground</div>
        <div className="col">Resume</div>
      </div>

      <div className="Header">
        <div className="row top">
          <p1 className="featured">Featured Work</p1>
        </div>
      </div>
      <div className="Content">
        <div className="row left-content">
          <div className="col-5 left">
            <div className="cna">
              <h3>CNA case Study</h3>
            </div>
            <h6 className="cna1">Transforming Legacy to Usability</h6>
            <p className="cna2">
              Redesigned the core underwriting platform, doubling productivity
              and improving system performance by 50%
            </p>
            <button type=" submit" className="submit">
              View Project
            </button>
            <div>
              <button type="submit" className="User-Research">
                User Research
              </button>
              <button type="submit" className="UI-UX">
                UI/UX
              </button>
              <button type="submit" className=" Project-Planning">
                Project Planning
              </button>
              <button type="submit" className="Design-Testing">
                Design Testing
              </button>
              <button type="submit" className=" Information-Architecture">
                Information Architecture
              </button>
            </div>
          </div>
          <div className="col-7 right">
            <img src={mysvg} alt="Cna icon" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
