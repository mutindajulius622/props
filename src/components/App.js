import React from "react";
import Header from "./Header";
import About from "./About";
import ArticleList from "./ArticleList";

function App() {
  // You'll need to pass actual data here
  return (
    <div className="App">
      <Header name="Underreacted" />
      <About 
        image="../assets/logo" 
        about="A blog about learning React" 
      />
      <ArticleList posts={[]} /> {/* Add your posts data here */}
    </div>
  );
}

export default App;