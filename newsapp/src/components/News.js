import React, { useState,useEffect } from "react";
import Newsitem from "./Newsitem.js";
import Spinner from "./Spinner.js";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

export default function News(props){

  const[articles,setArticles] = useState([])
  const[loading,setLoading] = useState(false)
  const[page,setPage] = useState(1)
  const[totalResults,setTotalResults] = useState(0)
    // document.title = `News - ${capitalizeFirstLetter(props.category)}`;
  

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  const updatePage = async() => {
    props.setProgress(10);
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&pageSize=${props.pageSize}&page=${page}`;
    setLoading(true);
    props.setProgress(30);
    const data = await fetch(url);
    const parsedData = await data.json();
    props.setProgress(70);
    setArticles(parsedData.articles || [])
    setTotalResults(parsedData.totalResults)
    setLoading(false)
    props.setProgress(100);
    console.log("Fetched articles:", parsedData.articles);
  }

  useEffect(()=>{
    updatePage();
  }, [])

  const fetchMoreData = async () => {
      const nextPage = page + 1;
      setPage(nextPage);
      const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&pageSize=${props.pageSize}&page=${page}`;
      const data = await fetch(url);
      const parsedData = await data.json();
      setArticles(articles.concat(parsedData.articles || []))
      setTotalResults(parsedData.totalResults)
      };
    
  

  
    return (
      <div className="container my-3">
        <h1 style={{marginTop: '56px'}} className="text-center py-3">{`News 24X7 - Top Headlines on ${capitalizeFirstLetter(props.category)}`}</h1>
        {loading && <Spinner />}
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length < totalResults}
          loader={<Spinner />}
        >
          <div className="container">
            <div className="row">
              {articles.map((element) => (
                element && element.title ? (
                  <div className="col-md-4" key={element.url}>
                    <Newsitem
                      title={element.title ? element.title.split(" ").slice(0, 8).join(" ")+"..." : ""}
                      description={element.description ? element.description.slice(0, 88) : "No description available"}
                      imageUrl={element.urlToImage}
                      newsUrl={element.url}
                      author={element.author}
                      date={element.publishedAt}
                      source={element.source.name}
                    />
                  </div>
                ) : null
              ))}
            </div>
          </div>
        </InfiniteScroll>
      </div>
    );
  
  }


News.defaultProps = {
  country: "in",
  pageSize: 6,
  category: "general",
};

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
  apiKey: PropTypes.string.isRequired,
  setProgress: PropTypes.func.isRequired,
};
 