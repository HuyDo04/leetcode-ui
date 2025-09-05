import { useState, useEffect } from "react";
import Icon from "../Icon";
import styles from "./TopicTags.module.scss";

const TopicTags = ({ onTagChange }) => {
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchTopics();
    }, []);

    const fetchTopics = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:3001/api/tags');
            const data = await response.json();

            if (data.success) {
                setTopics(data.data.tags);
            } else {
                setError(data.message || 'Failed to load topics');
            }
        } catch (err) {
            setError('Network error');
            console.error('Error fetching topics:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className={styles.topicTags}>
                <div className={styles.loading}>
                    <Icon name="spinner" size="sm" />
                    <span>Loading topics...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.topicTags}>
                <div className={styles.error}>
                    <Icon name="exclamation-triangle" size="sm" />
                    <span>Error: {error}</span>
                    <button onClick={fetchTopics} className={styles.retryBtn}>
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    const handleTagClick = (topic) => {
        if (onTagChange) {
            onTagChange(topic);
        }
    };

    return (
        <div className={styles.topicTags}>
            {topics.map((topic) => (
                <div
                    key={topic.id}
                    className={styles.tag}
                    onClick={() => handleTagClick(topic)}
                    style={{ cursor: 'pointer' }}
                >
                    <span className={styles.name}>{topic.name}</span>
                    {topic.problem_count && (
                        <span className={styles.count}>{topic.problem_count}</span>
                    )}
                </div>
            ))}
        </div>
    );
};

export default TopicTags;
