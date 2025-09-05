import { useState } from "react";
import HeroSection from "../HeroSection"
import TopicTags from "../TopicTags"
import CategoryTabs from "../CategoryTabs"
import SearchBar from "../SearchBar"
import ProblemList from "../ProblemList"
import styles from "./MainContent.module.scss"

const MainContent = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTag, setSelectedTag] = useState(null);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSelectedTag(null); // Reset tag when category changes
  };

  const handleTagChange = (tag) => {
    setSelectedTag(tag);
    setSelectedCategory(null); // Reset category when tag changes
  };

  return (
    <main className={styles.mainContent}>
      <HeroSection />
      <TopicTags onTagChange={handleTagChange} />
      <CategoryTabs onCategoryChange={handleCategoryChange} />
      <SearchBar />
      <ProblemList
        selectedCategory={selectedCategory}
        selectedTag={selectedTag}
      />
    </main>
  )
}

export default MainContent
