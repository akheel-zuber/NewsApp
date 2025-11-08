import React from "react";

export default function Newsitem(props) {
    let {title, description, imageUrl, newsUrl, author, date, source} = props;
    return (
      <div className="my-3">
        <div className="card">
          <img src={!imageUrl?"https://i.ytimg.com/vi/5dqaDUWtIlg/hqdefault.jpg":imageUrl} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">{title}<span className="position-absolute top-0 end-0 tranlate-middle badge badge rounded-pill bg-danger">{source}
              <span className="visually-hidden">Source</span>
            </span>
            </h5>
            <p className="card-text">{description}</p>
            <p className="card-text"><small className="text-muted">By {author || author===''?author:"Anonymous"} On {new Date(date).toGMTString()}</small></p>
            <a rel="noreferrer" href={newsUrl} target="_blank" className="btn btn-sm btn-dark">
              Read More
            </a>
          </div>
        </div>
      </div>
    );
  }

