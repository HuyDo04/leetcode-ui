import { useNavigate } from "react-router-dom";
import Icon from "../Icon";
import styles from "./ProblemItem.module.scss";

// eslint-disable-next-line react/prop-types
const ProblemItem = ({ id, title, acceptance, difficulty, slug }) => {
    const navigate = useNavigate();

    const getDifficultyClass = (diff) => {
        if (diff === "Easy") return "easy";
        if (diff === "Med.") return "medium";
        if (diff === "Hard") return "hard";
        return "medium";
    };

    const handleClick = () => {
        if (slug) {
            navigate(`/problem/${slug}`);
        } else {
            navigate(`/problem/${id}`);
        }
    };

    return (
        <div
            className={styles.problemItem}
            onClick={handleClick}
            style={{ cursor: 'pointer' }}
        >
            <div className={styles.left}>
                <Icon name="file" size="sm" className={styles.status} />
                <span className={styles.id}>{id}.</span>
                <span className={styles.title}>{title}</span>
            </div>
            <div className={styles.right}>
                <span className={styles.acceptance}>{acceptance}</span>
                <span
                    className={`${styles.difficulty} ${styles[getDifficultyClass(difficulty)]
                        }`}
                >
                    {difficulty}
                </span>
                <div className={styles.actions}>
                    <Icon name="bars" size="sm" className={styles.bars} />
                </div>
            </div>
        </div>
    );
};

export default ProblemItem;
