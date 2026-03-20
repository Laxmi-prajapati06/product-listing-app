function FilterBar(props) {
  const {
    categories,
    selectedCategory,
    setSelectedCategory,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    sortOrder,
    setSortOrder,
  } = props;

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  const handleMinPriceChange = (event) => {
    setMinPrice(event.target.value);
  };

  const handleMaxPriceChange = (event) => {
    setMaxPrice(event.target.value);
  };

  const handleSortChange = (event) => {
    setSortOrder(event.target.value);
  };

  return (
    <section className="filter-bar">
      <div className="filter-group">
        <label htmlFor="category">Choose Category</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={handleCategoryChange}
        >
          <option value="all">All Categories</option>
          {categories.map((item, i) => {
            return (
              <option key={i} value={item}>
                {item}
              </option>
            );
          })}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="minPrice">Minimum Price</label>
        <input
          id="minPrice"
          type="number"
          placeholder="Enter minimum price"
          value={minPrice}
          onChange={handleMinPriceChange}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="maxPrice">Maximum Price</label>
        <input
          id="maxPrice"
          type="number"
          placeholder="Enter maximum price"
          value={maxPrice}
          onChange={handleMaxPriceChange}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="sortPrice">Price Sorting</label>
        <select id="sortPrice" value={sortOrder} onChange={handleSortChange}>
          <option value="">No Sorting</option>
          <option value="asc">Price: Low to High</option>
          <option value="desc">Price: High to Low</option>
        </select>
      </div>
    </section>
  );
}

export default FilterBar;