
class APIfeatures {
  constructor(query,queryStr){
    this.query = query;
    this.queryStr = queryStr;
  }
  
  search(){
    const keyword = this.queryStr.keyword
      ? {
          name: {
            $regex: this.queryStr.keyword,
            $options: "i",
          },
      }
    : {};
  this.query = this.query.find({...keyword});
  return this;
  }
  filter(){
    const queryCopy = {...this.queryStr};
    console.log(queryCopy);
    
    const removeFields = ["keyword", "limit", "page"];
    removeFields.forEach((el) => delete queryCopy[e1]);
    console.log(queryCopy);


    let queryStr= JSON.stringify(queryCopy);
    queryStr = queryStr.replace(/\b(gt|gte|It|Ite)\b/g, (match) => `$${match}`);
    console.log(queryStr);
    
    this.query = this.query.find(JSON.parse(queryStr));
    if(this.queryStr.sortBy) {
      const sortBy = this.queryStr.sortBy.toLowerCase();
      
      if(sortBy === "ratings"){
        sortQuery = { ratings: -1 };
      }
      
      else if(sortBy === "reviews") {
        sortQuery = { numOfReviews: -1 };
      }
    }
    this.query = this.query.sort(sortQuery);
    return this;
  }
  pagination(resPerPage){
    const currentPage = Number(this.queryStr.page) || 1;
    const skip = resPerPage * (currentPage - 1);
    this.query = this.query.limit(resPerPage).skip(skip);
  }
  
  sort() {
    if(this.queryStr.sortBy){
      const sortBy = this.queryStr.sortBy.toLowerCase();
      let sortQuery = {};
      
      if(sortBy === "ratings"){
        sortQuery = { ratings: -1 };
      }
      else if(sortBy === "reviews"){
        sortQuery = { numOfReviews: -1 };
      }
      this.query = this.query.sort(sortQuery);
    }
    return this;
  }
}


module.exports = APIfeatures;