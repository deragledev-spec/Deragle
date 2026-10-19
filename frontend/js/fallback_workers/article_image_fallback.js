export function addHomeFallbackImages(articles){
  
  if (!articles){
    return null
  }
  
  articles.forEach( article => {
    if (!article["article_img"] || article["article_img"] === "" || article["article_img"] === null || article["article_img"] === "None"){
      article["article_img"] = "assets/article_fallback_image.png"
    }
  })
  
  return articles;
}

export function addPulseFallbackImages(jsonobj){
  
  if (!jsonobj.articles){
    return null
  }
  
  jsonobj.articles.forEach( article => {
    if (!article["article_img"] || article["article_img"] === "" || article["article_img"] === null || article["article_img"] === "None"){
      article["article_img"] = "assets/article_fallback_image.png"
    }
  })
  
  return jsonobj;
}
