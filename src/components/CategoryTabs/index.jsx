import { useState, useEffect } from "react";
import Icon from "../Icon";
import styles from "./CategoryTabs.module.scss";

const CategoryTabs = ({ onCategoryChange }) => {
    const [activeTab, setActiveTab] = useState("All Topics");
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:3001/api/categories');
            const data = await response.json();

            if (data.success) {
                // Add "All Topics" as the first tab
                const allTopicsTab = { id: 0, name: "All Topics", icon: "clipboard-list" };
                setCategories([allTopicsTab, ...data.data.categories]);
            } else {
                setError(data.message || 'Failed to load categories');
            }
        } catch (err) {
            setError('Network error');
            console.error('Error fetching categories:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleTabClick = (category) => {
        setActiveTab(category.name);
        if (onCategoryChange) {
            onCategoryChange(category);
        }
    };

    if (loading) {
        return (
            <div className={styles.categoryTabs}>
                <div className={styles.loading}>
                    <Icon name="spinner" size="sm" />
                    <span>Loading categories...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.categoryTabs}>
                <div className={styles.error}>
                    <Icon name="exclamation-triangle" size="sm" />
                    <span>Error: {error}</span>
                    <button onClick={fetchCategories} className={styles.retryBtn}>
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.categoryTabs}>
            {categories.map((category) => (
                <button
                    key={category.id}
                    className={`${styles.tab} ${activeTab === category.name ? styles.active : ""
                        }`}
                    onClick={() => handleTabClick(category)}
                >
                    <span className={styles.icon}>
                        {category.name === "JavaScript" ? (
                            "JS"
                        ) : (
                            <Icon name={category.icon} size="sm" />
                        )}
                    </span>
                    <span className={styles.name}>{category.name}</span>
                </button>
            ))}
        </div>
    );
};

export default CategoryTabs;
