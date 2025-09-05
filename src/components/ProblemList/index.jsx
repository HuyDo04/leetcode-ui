import { useState, useEffect } from "react";
import ProblemItem from "../ProblemItem"
import Icon from "../Icon";
import styles from "./ProblemList.module.scss"

const ProblemList = ({ selectedCategory, selectedTag }) => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProblems();
  }, [selectedCategory, selectedTag]);

  const fetchProblems = async () => {
    try {
      setLoading(true);
      let url = 'http://localhost:3001/api/problems';
      const params = new URLSearchParams();

      if (selectedCategory && selectedCategory.id !== 0) {
        params.append('category_id', selectedCategory.id);
      }
      if (selectedTag) {
        params.append('tag_id', selectedTag.id);
      }

      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      if (data.success) {
        setProblems(data.data.problems);
      } else {
        setError(data.message || 'Failed to load problems');
      }
    } catch (err) {
      setError('Network error');
      console.error('Error fetching problems:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.problemList}>
        <div className={styles.loading}>
          <Icon name="spinner" size="sm" />
          <span>Loading problems...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.problemList}>
        <div className={styles.error}>
          <Icon name="exclamation-triangle" size="sm" />
          <span>Error: {error}</span>
          <button onClick={fetchProblems} className={styles.retryBtn}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (problems.length === 0) {
    return (
      <div className={styles.problemList}>
        <div className={styles.empty}>
          <Icon name="inbox" size="lg" />
          <p>No problems found</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.problemList}>
      {problems.map((problem) => (
        <ProblemItem
          key={problem.id}
          id={problem.id}
          title={problem.title}
          slug={problem.slug}
          difficulty={problem.difficulty}
          acceptance={problem.acceptance || "N/A"}
        />
      ))}
    </div>
  )
}

export default ProblemList
