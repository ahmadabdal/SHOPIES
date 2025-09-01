class APIfilter {
  constructor(query, queryStr) {
    this.query = query;
    this.queryStr = queryStr;
  }
  search() {
    const keyword = this.queryStr.keyword
      ? {
          name: {
            $regex: this.queryStr.keyword,
            $options: "i",
          },
        }
      : {};
    this.query = this.query.find({ ...keyword });
    return this;
  }

 filters() {
  const queryCopy = { ...this.queryStr };

  // Remove fields not for filtering
  const removeFields = ["keyword", "limit", "page"];
  removeFields.forEach((key) => delete queryCopy[key]);

  let mongoQuery = {};

  // Loop through query keys
  Object.keys(queryCopy).forEach((field) => {
    if (field.includes("[")) {
      // Example: price[gte]
      const [key, operator] = field.split(/\[|\]/).filter(Boolean);
      if (!mongoQuery[key]) mongoQuery[key] = {};
      mongoQuery[key][`$${operator}`] = isNaN(queryCopy[field])
        ? queryCopy[field]
        : Number(queryCopy[field]);
    } else {
      mongoQuery[field] = queryCopy[field];
    }
  });

  console.log("✅ Final MongoDB Query:", mongoQuery);

  this.query = this.query.find(mongoQuery);
  return this;
}

pagination(resultPerPage) {
    const currentPage = Number(this.queryStr.page) || 1;
    const skip = resultPerPage * (currentPage - 1);
    this.query = this.query.limit(resultPerPage).skip(skip);
    return this;
  }     

}

export default APIfilter;
